import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Patch,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Transactions')
@Controller('transactions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle transaction' })
  @ApiResponse({
    status: 201,
    description: 'Transaction créée avec succès',
  })
  createTransaction(
    @CurrentUser() user: any,
    @Body() createTransactionDto: CreateTransactionDto,
  ) {
    return this.transactionsService.createTransaction(
      user.id,
      createTransactionDto,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Obtenir mes transactions' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  @ApiResponse({
    status: 200,
    description: 'Liste des transactions',
  })
  getTransactions(
    @CurrentUser() user: any,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.transactionsService.getUserTransactions(
      user.id,
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20,
    );
  }

  @Get('stats')
  @ApiOperation({ summary: 'Obtenir les statistiques de mes transactions' })
  @ApiResponse({
    status: 200,
    description: 'Statistiques',
  })
  getStats(@CurrentUser() user: any) {
    return this.transactionsService.getTransactionStats(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une transaction par ID' })
  @ApiResponse({
    status: 200,
    description: 'Détails de la transaction',
  })
  @ApiResponse({
    status: 404,
    description: 'Transaction non trouvée',
  })
  getTransaction(@CurrentUser() user: any, @Param('id') id: string) {
    return this.transactionsService.getTransactionById(id, user.id);
  }

  // Méthodes de paiement
  @Post('payment-methods')
  @ApiOperation({ summary: 'Ajouter une méthode de paiement' }}
  @ApiResponse({
    status: 201,
    description: 'Méthode de paiement ajoutée',
  })
  addPaymentMethod(
    @CurrentUser() user: any,
    @Body() body: { type: string; numeroTelephone: string },
  ) {
    return this.transactionsService.addPaymentMethod(
      user.id,
      body.type,
      body.numeroTelephone,
    );
  }

  @Get('payment-methods/list')
  @ApiOperation({ summary: 'Lister mes méthodes de paiement' })
  @ApiResponse({
    status: 200,
    description: 'Liste des méthodes',
  })
  getPaymentMethods(@CurrentUser() user: any) {
    return this.transactionsService.getPaymentMethods(user.id);
  }

  @Patch('payment-methods/:id/default')
  @ApiOperation({ summary: 'Définir une méthode de paiement par défaut' })
  @ApiResponse({
    status: 200,
    description: 'Méthode définie par défaut',
  })
  setDefaultPaymentMethod(@CurrentUser() user: any, @Param('id') id: string) {
    return this.transactionsService.setDefaultPaymentMethod(id, user.id);
  }

  @Delete('payment-methods/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Supprimer une méthode de paiement' })
  @ApiResponse({
    status: 200,
    description: 'Méthode supprimée',
  })
  deletePaymentMethod(@CurrentUser() user: any, @Param('id') id: string) {
    return this.transactionsService.deletePaymentMethod(id, user.id);
  }
}
