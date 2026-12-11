import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async getPlans() {
    return this.prisma.planAbonnement.findMany({
      where: { actif: true },
      orderBy: { prixMensuel: 'asc' },
    });
  }

  async getPlanById(id: string) {
    const plan = await this.prisma.planAbonnement.findUnique({
      where: { id },
    });

    if (!plan) {
      throw new NotFoundException('Plan d'abonnement non trouvé');
    }

    return plan;
  }

  async createSubscription(
    utilisateurId: string,
    createSubscriptionDto: CreateSubscriptionDto,
  ) {
    // Vérifier qu'il n'existe pas déjà un abonnement actif
    const existingSubscription = await this.prisma.abonnement.findFirst({
      where: {
        utilisateurId,
        statut: 'ACTIF',
      },
    });

    if (existingSubscription) {
      throw new BadRequestException('Un abonnement actif existe déjà');
    }

    const plan = await this.getPlanById(createSubscriptionDto.planAbonnementId);

    // Calculer les dates
    const dateDebut = new Date();
    let dateFin = new Date();

    switch (createSubscriptionDto.typeAbonnement) {
      case 'MENSUEL':
        dateFin.setMonth(dateFin.getMonth() + 1);
        break;
      case 'TRIMESTRIEL':
        dateFin.setMonth(dateFin.getMonth() + 3);
        break;
      case 'ANNUEL':
        dateFin.setFullYear(dateFin.getFullYear() + 1);
        break;
    }

    // Calculer le montant
    let montant = plan.prixMensuel;
    if (createSubscriptionDto.typeAbonnement === 'TRIMESTRIEL') {
      montant = plan.prixMensuel * 3 * 0.9; // 10% de réduction
    } else if (createSubscriptionDto.typeAbonnement === 'ANNUEL') {
      montant = plan.prixMensuel * 12 * 0.8; // 20% de réduction
    }

    const abonnement = await this.prisma.abonnement.create({
      data: {
        utilisateurId,
        planAbonnementId: createSubscriptionDto.planAbonnementId,
        typeAbonnement: createSubscriptionDto.typeAbonnement,
        dateDebut,
        dateFin,
        dateProchainPaiement: dateFin,
        statut: 'ACTIF',
        renouvellementAuto: true,
      },
      include: {
        plan: true,
      },
    });

    // Créer la transaction de paiement
    await this.prisma.transaction.create({
      data: {
        utilisateurId,
        abonnementId: abonnement.id,
        methodePaiementId: createSubscriptionDto.methodePaiementId,
        montant,
        devise: plan.devise,
        type: 'ABONNEMENT',
        statut: 'EN_ATTENTE',
      },
    });

    return abonnement;
  }

  async getUserSubscriptions(utilisateurId: string) {
    return this.prisma.abonnement.findMany({
      where: { utilisateurId },
      include: {
        plan: true,
      },
      orderBy: { dateCreation: 'desc' },
    });
  }

  async getCurrentSubscription(utilisateurId: string) {
    const subscription = await this.prisma.abonnement.findFirst({
      where: {
        utilisateurId,
        statut: 'ACTIF',
      },
      include: {
        plan: true,
      },
    });

    if (!subscription) {
      throw new NotFoundException('Aucun abonnement actif');
    }

    return subscription;
  }

  async cancelSubscription(utilisateurId: string, abonnementId: string) {
    const abonnement = await this.prisma.abonnement.findFirst({
      where: {
        id: abonnementId,
        utilisateurId,
      },
    });

    if (!abonnement) {
      throw new NotFoundException('Abonnement non trouvé');
    }

    if (abonnement.statut !== 'ACTIF') {
      throw new BadRequestException('L'abonnement n'est pas actif');
    }

    await this.prisma.abonnement.update({
      where: { id: abonnementId },
      data: {
        renouvellementAuto: false,
        statut: 'ANNULE',
        dateAnnulation: new Date(),
      },
    });

    return { message: 'Abonnement annulé avec succès' };
  }

  async hasActiveSubscription(utilisateurId: string): Promise<boolean> {
    const count = await this.prisma.abonnement.count({
      where: {
        utilisateurId,
        statut: 'ACTIF',
        dateFin: {
          gte: new Date(),
        },
      },
    });

    return count > 0;
  }

  async canAccessContent(
    utilisateurId: string,
    contentType: 'film' | 'serie',
    contentId: string,
  ): Promise<boolean> {
    // Vérifier l'abonnement actif
    const hasSubscription = await this.hasActiveSubscription(utilisateurId);
    if (!hasSubscription) {
      return false;
    }

    // Obtenir le plan actuel
    const subscription = await this.getCurrentSubscription(utilisateurId);

    // Vérifier les restrictions du plan
    if (contentType === 'film') {
      const film = await this.prisma.film.findUnique({
        where: { id: contentId },
        select: {
          disponibleStreaming: true,
          classificationAge: true,
        },
      });

      if (!film || !film.disponibleStreaming) {
        return false;
      }

      // Vérifier la classification d'âge si nécessaire
      // TODO: Implémenter la logique de vérification d'âge
    }

    return true;
  }
}
