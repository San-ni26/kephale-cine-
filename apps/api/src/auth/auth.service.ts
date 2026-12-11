import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../common/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  // Inscription
  async inscription(dto: {
    email: string;
    motDePasse: string;
    prenom: string;
    nom: string;
    telephone?: string;
    paysId?: string;
  }) {
    // Vérifier si l'email existe
    const existe = await this.prisma.utilisateur.findUnique({
      where: { email: dto.email },
    });

    if (existe) {
      throw new ConflictException('Cet email est déjà utilisé');
    }

    // Hasher le mot de passe
    const motDePasseHash = await bcrypt.hash(dto.motDePasse, 10);

    // Créer l'utilisateur
    const utilisateur = await this.prisma.utilisateur.create({
      data: {
        email: dto.email,
        motDePasse: motDePasseHash,
        prenom: dto.prenom,
        nom: dto.nom,
        telephone: dto.telephone,
        paysId: dto.paysId,
        roles: {
          create: {
            role: {
              connect: {
                code: 'SPECTATEUR',
              },
            },
          },
        },
        profilSpectateur: {
          create: {},
        },
      },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    // Créer le token de vérification email
    await this.creerTokenVerificationEmail(utilisateur.id, utilisateur.email);

    // Générer les tokens
    const tokens = await this.genererTokens(utilisateur.id);

    return {
      utilisateur: this.serialiserUtilisateur(utilisateur),
      ...tokens,
    };
  }

  // Connexion
  async connexion(email: string, motDePasse: string, ip: string, userAgent?: string) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { email },
      include: {
        roles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
        permissions: {
          include: {
            permission: true,
          },
        },
      },
    });

    if (!utilisateur) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    if (utilisateur.compteBloque) {
      throw new UnauthorizedException(
        'Votre compte est bloqué. Contactez le support.',
      );
    }

    // Vérifier le mot de passe
    const motDePasseValide = await bcrypt.compare(
      motDePasse,
      utilisateur.motDePasse,
    );

    if (!motDePasseValide) {
      // Incrémenter les tentatives
      await this.prisma.utilisateur.update({
        where: { id: utilisateur.id },
        data: {
          tentativesConnexion: {
            increment: 1,
          },
        },
      });

      // Bloquer si trop de tentatives
      if (utilisateur.tentativesConnexion >= 4) {
        await this.prisma.utilisateur.update({
          where: { id: utilisateur.id },
          data: {
            compteBloque: true,
            dateBlocage: new Date(),
          },
        });
      }

      throw new UnauthorizedException('Identifiants invalides');
    }

    // Réinitialiser les tentatives
    await this.prisma.utilisateur.update({
      where: { id: utilisateur.id },
      data: {
        tentativesConnexion: 0,
        dernierConnexion: new Date(),
      },
    });

    // Créer la session
    const tokens = await this.genererTokens(utilisateur.id);
    await this.creerSession(utilisateur.id, tokens.accessToken, ip, userAgent);

    // Log audit
    await this.logAudit({
      utilisateurId: utilisateur.id,
      typeEvenement: 'CONNEXION',
      action: 'connexion_reussie',
      adresseIP: ip,
      succes: true,
    });

    return {
      utilisateur: this.serialiserUtilisateur(utilisateur),
      ...tokens,
    };
  }

  // Déconnexion
  async deconnexion(utilisateurId: string, jeton: string) {
    // Révoquer le refresh token
    await this.prisma.tokenRefresh.updateMany({
      where: {
        utilisateurId,
        revoque: false,
      },
      data: {
        revoque: true,
        dateRevocation: new Date(),
      },
    });

    // Désactiver la session
    await this.prisma.sessionUtilisateur.updateMany({
      where: {
        utilisateurId,
        jeton,
      },
      data: {
        actif: false,
      },
    });

    return { message: 'Déconnexion réussie' };
  }

  // Rafraîchir le token
  async rafraichirToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      // Vérifier si le token est révoqué
      const tokenDb = await this.prisma.tokenRefresh.findUnique({
        where: { jeton: refreshToken },
      });

      if (!tokenDb || tokenDb.revoque) {
        throw new UnauthorizedException('Token invalide ou révoqué');
      }

      // Générer de nouveaux tokens
      const tokens = await this.genererTokens(payload.sub);

      // Révoquer l'ancien refresh token
      await this.prisma.tokenRefresh.update({
        where: { id: tokenDb.id },
        data: {
          revoque: true,
          dateRevocation: new Date(),
        },
      });

      return tokens;
    } catch (error) {
      throw new UnauthorizedException('Token invalide');
    }
  }

  // Demande de réinitialisation de mot de passe
  async demanderReinitialisationMotDePasse(email: string) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { email },
    });

    if (!utilisateur) {
      // Ne pas révéler si l'email existe
      return { message: 'Si cet email existe, un lien de réinitialisation a été envoyé' };
    }

    // Générer un token
    const jeton = randomBytes(32).toString('hex');

    await this.prisma.reinitialisationMotDePasse.create({
      data: {
        utilisateurId: utilisateur.id,
        jeton,
        dateExpiration: new Date(Date.now() + 3600000), // 1 heure
      },
    });

    // TODO: Envoyer l'email avec le lien
    // await this.emailService.envoyerReinitialisationMotDePasse(email, jeton);

    return { message: 'Si cet email existe, un lien de réinitialisation a été envoyé' };
  }

  // Réinitialiser le mot de passe
  async reinitialiserMotDePasse(jeton: string, nouveauMotDePasse: string) {
    const reinitialisation = await this.prisma.reinitialisationMotDePasse.findUnique({
      where: { jeton },
      include: { utilisateur: true },
    });

    if (!reinitialisation) {
      throw new BadRequestException('Token invalide');
    }

    if (reinitialisation.utilise) {
      throw new BadRequestException('Ce token a déjà été utilisé');
    }

    if (reinitialisation.dateExpiration < new Date()) {
      throw new BadRequestException('Ce token a expiré');
    }

    // Hasher le nouveau mot de passe
    const motDePasseHash = await bcrypt.hash(nouveauMotDePasse, 10);

    // Mettre à jour le mot de passe
    await this.prisma.utilisateur.update({
      where: { id: reinitialisation.utilisateurId },
      data: {
        motDePasse: motDePasseHash,
        tentativesConnexion: 0,
        compteBloque: false,
      },
    });

    // Marquer le token comme utilisé
    await this.prisma.reinitialisationMotDePasse.update({
      where: { id: reinitialisation.id },
      data: {
        utilise: true,
        dateUtilisation: new Date(),
      },
    });

    // Révoquer tous les refresh tokens
    await this.prisma.tokenRefresh.updateMany({
      where: { utilisateurId: reinitialisation.utilisateurId },
      data: {
        revoque: true,
        dateRevocation: new Date(),
      },
    });

    return { message: 'Mot de passe réinitialisé avec succès' };
  }

  // Vérifier l'email
  async verifierEmail(jeton: string) {
    const verification = await this.prisma.verificationEmail.findUnique({
      where: { jeton },
    });

    if (!verification) {
      throw new BadRequestException('Token invalide');
    }

    if (verification.statut === 'VERIFIE') {
      throw new BadRequestException('Cet email est déjà vérifié');
    }

    if (verification.dateExpiration < new Date()) {
      throw new BadRequestException('Ce token a expiré');
    }

    // Marquer comme vérifié
    await this.prisma.$transaction([
      this.prisma.utilisateur.update({
        where: { id: verification.utilisateurId },
        data: { emailVerifie: true },
      }),
      this.prisma.verificationEmail.update({
        where: { id: verification.id },
        data: {
          statut: 'VERIFIE',
          dateVerification: new Date(),
        },
      }),
    ]);

    return { message: 'Email vérifié avec succès' };
  }

  // Valider un utilisateur (pour Passport Local Strategy)
  async validerUtilisateur(email: string, motDePasse: string) {
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { email },
      include: {
        roles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!utilisateur) {
      return null;
    }

    const motDePasseValide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);

    if (!motDePasseValide) {
      return null;
    }

    return this.serialiserUtilisateur(utilisateur);
  }

  // Générer les tokens JWT
  private async genererTokens(utilisateurId: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: utilisateurId },
        {
          secret: this.configService.get('JWT_SECRET'),
          expiresIn: this.configService.get('JWT_EXPIRATION', '15m'),
        },
      ),
      this.jwtService.signAsync(
        { sub: utilisateurId },
        {
          secret: this.configService.get('JWT_REFRESH_SECRET'),
          expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION', '7d'),
        },
      ),
    ]);

    // Stocker le refresh token
    const jetonHash = await bcrypt.hash(refreshToken, 10);
    await this.prisma.tokenRefresh.create({
      data: {
        utilisateurId,
        jeton: refreshToken,
        jetonHash,
        dateExpiration: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 jours
      },
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: this.configService.get('JWT_EXPIRATION', '15m'),
    };
  }

  // Créer une session
  private async creerSession(
    utilisateurId: string,
    jeton: string,
    ip: string,
    userAgent?: string,
  ) {
    return this.prisma.sessionUtilisateur.create({
      data: {
        utilisateurId,
        jeton,
        adresseIP: ip,
        navigateur: userAgent,
        dateExpiration: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 jours
      },
    });
  }

  // Créer un token de vérification email
  private async creerTokenVerificationEmail(utilisateurId: string, email: string) {
    const jeton = randomBytes(32).toString('hex');

    await this.prisma.verificationEmail.create({
      data: {
        utilisateurId,
        email,
        jeton,
        dateExpiration: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 heures
      },
    });

    // TODO: Envoyer l'email de vérification
    // await this.emailService.envoyerVerificationEmail(email, jeton);

    return jeton;
  }

  // Logger les événements d'audit
  private async logAudit(data: {
    utilisateurId?: string;
    typeEvenement: string;
    action: string;
    adresseIP: string;
    succes: boolean;
    messageErreur?: string;
  }) {
    return this.prisma.logAudit.create({
      data: {
        ...data,
        typeEvenement: data.typeEvenement as any,
      },
    });
  }

  // Sérialiser l'utilisateur pour la réponse
  private serialiserUtilisateur(utilisateur: any) {
    const { motDePasse, ...utilisateurSansMdp } = utilisateur;

    return {
      ...utilisateurSansMdp,
      roles: utilisateur.roles?.map((ur: any) => ur.role.code) || [],
      permissions: this.extrairePermissions(utilisateur),
    };
  }

  // Extraire toutes les permissions (du rôle + directes)
  private extrairePermissions(utilisateur: any) {
    const permissions = new Set<string>();

    // Permissions du rôle
    utilisateur.roles?.forEach((ur: any) => {
      ur.role.permissions?.forEach((rp: any) => {
        permissions.add(rp.permission.code);
      });
    });

    // Permissions directes
    utilisateur.permissions?.forEach((up: any) => {
      if (up.accorde) {
        permissions.add(up.permission.code);
      } else {
        permissions.delete(up.permission.code);
      }
    });

    return Array.from(permissions);
  }
}
