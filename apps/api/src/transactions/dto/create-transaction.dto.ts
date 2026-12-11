import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, Min, IsEnum, IsOptional } from 'class-validator';

export enum TypeTransaction {
  ABONNEMENT = 'ABONNEMENT',
  LOCATION = 'LOCATION',
  ACHAT = 'ACHAT',
  DON = 'DON',
}

export class CreateTransactionDto {
  @ApiProperty({ example: 5000 })
  @IsNumber()
  @Min(0)
  montant: number;

  @ApiProperty({ example: 'XOF' })
  @IsString()
  devise: string;

  @ApiProperty({ enum: TypeTransaction, example: TypeTransaction.ABONNEMENT })
  @IsEnum(TypeTransaction)
  type: TypeTransaction;

  @ApiProperty({ example: 'payment-method-id' })
  @IsString()
  methodePaiementId: string;

  @ApiProperty({ example: 'abonnement-id', required: false })
  @IsString()
  @IsOptional()
  abonnementId?: string;

  @ApiProperty({ example: 'film-id', required: false })
  @IsString()
  @IsOptional()
  filmId?: string;
}
