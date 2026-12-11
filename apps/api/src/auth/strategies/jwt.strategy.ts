import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    // Récupérer l'utilisateur avec ses rôles et permissions
    const utilisateur = await this.prisma.utilisateur.findUnique({
      where: { id: payload.sub },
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
      throw new UnauthorizedException('Utilisateur introuvable');
    }

    if (utilisateur.compteBloque) {
      throw new UnauthorizedException('Compte bloqué');
    }

    // Extraire les rôles et permissions
    const roles = utilisateur.roles.map((ur) => ur.role.code);
    const permissions = new Set<string>();

    // Permissions du rôle
    utilisateur.roles.forEach((ur) => {
      ur.role.permissions.forEach((rp) => {
        permissions.add(rp.permission.code);
      });
    });

    // Permissions directes
    utilisateur.permissions.forEach((up) => {
      if (up.accorde) {
        permissions.add(up.permission.code);
      } else {
        permissions.delete(up.permission.code);
      }
    });

    return {
      id: utilisateur.id,
      email: utilisateur.email,
      prenom: utilisateur.prenom,
      nom: utilisateur.nom,
      roles,
      permissions: Array.from(permissions),
    };
  }
}
