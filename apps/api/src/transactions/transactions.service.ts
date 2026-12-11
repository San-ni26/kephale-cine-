import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async createTransaction(
    utilisateurId: string,
    createTransactionDto: CreateTransactionDto,
  ) {
    // Vérifier la méthode de paiement
    const methodePaiement = await this.prisma.methodePaiement.findFirst({
      where: {
        id: createTransactionDto.methodePaiementId,
        utilisateurId,
        actif: true,
      },
    });

    if (!methodePaiement) {
      throw new NotFoundException('Méthode de paiement non trouvée');
    }

    const transaction = await this.prisma.transaction.create({
      data: {
        utilisateurId,
        methodePaiementId: createTransactionDto.methodePaiementId,
        montant: createTransactionDto.montant,
        devise: createTransactionDto.devise,
        type: createTransactionDto.type,
        statut: 'EN_ATTENTE',
        abonnementId: createTransactionDto.abonnementId,
        filmId: createTransactionDto.filmId,
      },
      include: {
        methodePaiement: true,
      },
    });

    // TODO: Intégrer avec le gateway de paiement (Orange Money, MTN Mobile Money, Wave, etc.)
    // Pour l'instant, on simule un paiement réussi
    await this.processPayment(transaction.id);

    return transaction;
  }

  private async processPayment(transactionId: string) {
    // Simulation d'un traitement de paiement
    // Dans un cas réel, cela appellerait l'API du gateway de paiement

    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mettre à jour le statut de la transaction
    await this.prisma.transaction.update({
      where: { id: transactionId },
      data: {
        statut: 'REUSSI',
        dateTraitement: new Date(),
      },
    });
  }

  async getUserTransactions(
    utilisateurId: string,
    page: number = 1,
    limit: number = 20,
  ) {
    const skip = (page - 1) * limit;

    const [transactions, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where: { utilisateurId },
        skip,
        take: limit,
        include: {
          methodePaiement: {
            select: {
              type: true,
              dernierQuatreChiffres: true,
            },
          },
          abonnement: {
            select: {
              id: true,
              plan: {
                select: {
                  nom: true,
                },
              },
            },
          },
        },
        orderBy: { dateCreation: 'desc' },
      }),
      this.prisma.transaction.count({ where: { utilisateurId } }),
    ]);

    return {
      data: transactions,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getTransactionById(id: string, utilisateurId: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: {
        id,
        utilisateurId,
      },
      include: {
        methodePaiement: true,
        abonnement: {
          include: {
            plan: true,
          },
        },
        film: {
          select: {
            id: true,
            titrePrincipal: true,
            posterUrl: true,
          },
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction non trouvée');
    }

    return transaction;
  }

  // Méthodes de paiement
  async addPaymentMethod(
    utilisateurId: string,
    type: string,
    numeroTelephone: string,
  ) {
    const dernierQuatreChiffres = numeroTelephone.slice(-4);

    const methodePaiement = await this.prisma.methodePaiement.create({
      data: {
        utilisateurId,
        type,
        numeroTelephone,
        dernierQuatreChiffres,
        estDefaut: false,
        actif: true,
      },
    });

    return methodePaiement;
  }

  async getPaymentMethods(utilisateurId: string) {
    return this.prisma.methodePaiement.findMany({
      where: {
        utilisateurId,
        actif: true,
      },
      orderBy: { dateCreation: 'desc' },
    });
  }

  async deletePaymentMethod(id: string, utilisateurId: string) {
    const methodePaiement = await this.prisma.methodePaiement.findFirst({
      where: {
        id,
        utilisateurId,
      },
    });

    if (!methodePaiement) {
      throw new NotFoundException('Méthode de paiement non trouvée');
    }

    await this.prisma.methodePaiement.update({
      where: { id },
      data: { actif: false },
    });

    return { message: 'Méthode de paiement supprimée avec succès' };
  }

  async setDefaultPaymentMethod(id: string, utilisateurId: string) {
    const methodePaiement = await this.prisma.methodePaiement.findFirst({
      where: {
        id,
        utilisateurId,
        actif: true,
      },
    });

    if (!methodePaiement) {
      throw new NotFoundException('Méthode de paiement non trouvée');
    }

    // Désactiver toutes les méthodes par défaut
    await this.prisma.methodePaiement.updateMany({
      where: {
        utilisateurId,
        estDefaut: true,
      },
      data: { estDefaut: false },
    });

    // Activer la nouvelle méthode par défaut
    await this.prisma.methodePaiement.update({
      where: { id },
      data: { estDefaut: true },
    });

    return { message: 'Méthode de paiement définie par défaut' };
  }

  // Statistiques
  async getTransactionStats(utilisateurId: string) {
    const stats = await this.prisma.transaction.groupBy({
      by: ['statut'],
      where: { utilisateurId },
      _count: true,
      _sum: {
        montant: true,
      },
    });

    const totalDepense = await this.prisma.transaction.aggregate({
      where: {
        utilisateurId,
        statut: 'REUSSI',
      },
      _sum: {
        montant: true,
      },
    });

    return {
      parStatut: stats,
      totalDepense: totalDepense._sum.montant || 0,
    };
  }
}
