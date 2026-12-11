import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateProfilSpectateurDto } from './dto/create-profil-spectateur.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.utilisateur.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Cet email est déjà utilisé');
    }

    const motDePasseHash = await bcrypt.hash(createUserDto.motDePasse, 10);

    const user = await this.prisma.utilisateur.create({
      data: {
        email: createUserDto.email,
        motDePasseHash,
        prenom: createUserDto.prenom,
        nom: createUserDto.nom,
        telephone: createUserDto.telephone,
        dateNaissance: createUserDto.dateNaissance
          ? new Date(createUserDto.dateNaissance)
          : null,
        typeUtilisateur: createUserDto.typeUtilisateur,
        codePays: createUserDto.codePays,
        codeLangue: createUserDto.codeLangue || 'fr',
        emailVerifie: false,
        actif: true,
      },
      select: {
        id: true,
        email: true,
        prenom: true,
        nom: true,
        telephone: true,
        dateNaissance: true,
        avatarUrl: true,
        typeUtilisateur: true,
        emailVerifie: true,
        actif: true,
        dateCreation: true,
      },
    });

    return user;
  }

  async findAll(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.prisma.utilisateur.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          prenom: true,
          nom: true,
          telephone: true,
          avatarUrl: true,
          typeUtilisateur: true,
          emailVerifie: true,
          actif: true,
          dateCreation: true,
          _count: {
            select: {
              profilsSpectateur: true,
            },
          },
        },
        orderBy: { dateCreation: 'desc' },
      }),
      this.prisma.utilisateur.count(),
    ]);

    return {
      data: users,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        prenom: true,
        nom: true,
        telephone: true,
        dateNaissance: true,
        avatarUrl: true,
        biographie: true,
        typeUtilisateur: true,
        emailVerifie: true,
        actif: true,
        codePays: true,
        codeLangue: true,
        dateCreation: true,
        dateModification: true,
        profilsSpectateur: {
          select: {
            id: true,
            nomProfil: true,
            avatarUrl: true,
            estEnfant: true,
            ageMinimum: true,
            actif: true,
          },
        },
        roles: {
          select: {
            role: {
              select: {
                id: true,
                nom: true,
                description: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.utilisateur.findUnique({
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
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    const user = await this.prisma.utilisateur.update({
      where: { id },
      data: {
        ...updateUserDto,
        dateModification: new Date(),
      },
      select: {
        id: true,
        email: true,
        prenom: true,
        nom: true,
        telephone: true,
        avatarUrl: true,
        biographie: true,
        typeUtilisateur: true,
        dateModification: true,
      },
    });

    return user;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.utilisateur.update({
      where: { id },
      data: {
        actif: false,
        dateModification: new Date(),
      },
    });

    return { message: 'Utilisateur désactivé avec succès' };
  }

  // Profils spectateurs
  async createProfilSpectateur(
    utilisateurId: string,
    createProfilDto: CreateProfilSpectateurDto,
  ) {
    const user = await this.findOne(utilisateurId);

    const profilsCount = await this.prisma.profilSpectateur.count({
      where: { utilisateurId },
    });

    if (profilsCount >= 5) {
      throw new BadRequestException(
        'Nombre maximum de profils atteint (5 profils)',
      );
    }

    const profil = await this.prisma.profilSpectateur.create({
      data: {
        utilisateurId,
        nomProfil: createProfilDto.nomProfil,
        avatarUrl: createProfilDto.avatarUrl,
        estEnfant: createProfilDto.estEnfant,
        ageMinimum: createProfilDto.ageMinimum,
        codePin: createProfilDto.codePin,
        actif: true,
      },
    });

    return profil;
  }

  async getProfilsSpectateur(utilisateurId: string) {
    await this.findOne(utilisateurId);

    return this.prisma.profilSpectateur.findMany({
      where: { utilisateurId, actif: true },
      select: {
        id: true,
        nomProfil: true,
        avatarUrl: true,
        estEnfant: true,
        ageMinimum: true,
        dateCreation: true,
      },
    });
  }

  async deleteProfilSpectateur(utilisateurId: string, profilId: string) {
    const profil = await this.prisma.profilSpectateur.findFirst({
      where: {
        id: profilId,
        utilisateurId,
      },
    });

    if (!profil) {
      throw new NotFoundException('Profil non trouvé');
    }

    await this.prisma.profilSpectateur.update({
      where: { id: profilId },
      data: { actif: false },
    });

    return { message: 'Profil supprimé avec succès' };
  }
}
