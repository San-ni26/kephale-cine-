import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum } from 'class-validator';

export enum TypeAbonnement {
  MENSUEL = 'MENSUEL',
  TRIMESTRIEL = 'TRIMESTRIEL',
  ANNUEL = 'ANNUEL',
}

export class CreateSubscriptionDto {
  @ApiProperty({ example: 'plan-premium-id' })
  @IsString()
  planAbonnementId: string;

  @ApiProperty({ enum: TypeAbonnement, example: TypeAbonnement.MENSUEL })
  @IsEnum(TypeAbonnement)
  typeAbonnement: TypeAbonnement;

  @ApiProperty({ example: 'payment-method-id' })
  @IsString()
  methodePaiementId: string;
}
