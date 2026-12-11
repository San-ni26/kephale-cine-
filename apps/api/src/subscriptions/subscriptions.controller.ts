import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Abonnements')
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Get('plans')
  @Public()
  @ApiOperation({ summary: 'Lister tous les plans d'abonnement' })
  @ApiResponse({
    status: 200,
    description: 'Liste des plans',
  })
  getPlans() {
    return this.subscriptionsService.getPlans();
  }

  @Get('plans/:id')
  @Public()
  @ApiOperation({ summary: 'Obtenir un plan par ID' })
  @ApiResponse({
    status: 200,
    description: 'Détails du plan',
  })
  getPlan(@Param('id') id: string) {
    return this.subscriptionsService.getPlanById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un nouvel abonnement' })
  @ApiResponse({
    status: 201,
    description: 'Abonnement créé avec succès',
  })
  @ApiResponse({
    status: 400,
    description: 'Un abonnement actif existe déjà',
  })
  createSubscription(
    @CurrentUser() user: any,
    @Body() createSubscriptionDto: CreateSubscriptionDto,
  ) {
    return this.subscriptionsService.createSubscription(
      user.id,
      createSubscriptionDto,
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir mes abonnements' })
  @ApiResponse({
    status: 200,
    description: 'Liste des abonnements',
  })
  getMySubscriptions(@CurrentUser() user: any) {
    return this.subscriptionsService.getUserSubscriptions(user.id);
  }

  @Get('me/current')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir mon abonnement actif' })
  @ApiResponse({
    status: 200,
    description: 'Abonnement actif',
  })
  @ApiResponse({
    status: 404,
    description: 'Aucun abonnement actif',
  })
  getCurrentSubscription(@CurrentUser() user: any) {
    return this.subscriptionsService.getCurrentSubscription(user.id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Annuler un abonnement' })
  @ApiResponse({
    status: 200,
    description: 'Abonnement annulé',
  })
  cancelSubscription(@CurrentUser() user: any, @Param('id') id: string) {
    return this.subscriptionsService.cancelSubscription(user.id, id);
  }

  @Get('access/:type/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Vérifier l'accès à un contenu' })
  @ApiResponse({
    status: 200,
    description: 'Statut d'accès',
  })
  async checkAccess(
    @CurrentUser() user: any,
    @Param('type') type: string,
    @Param('id') id: string,
  ) {
    if (type !== 'film' && type !== 'serie') {
      throw new Error('Type invalide. Utilisez "film" ou "serie".');
    }

    const hasAccess = await this.subscriptionsService.canAccessContent(
      user.id,
      type as 'film' | 'serie',
      id,
    );

    return { hasAccess };
  }
}
