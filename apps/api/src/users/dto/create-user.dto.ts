import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
  IsDateString,
} from 'class-validator';

export enum TypeUtilisateur {
  SPECTATEUR = 'SPECTATEUR',
  CREATEUR = 'CREATEUR',
  ADMIN = 'ADMIN',
}

export class CreateUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'motdepasse123', minLength: 8 })
  @IsString()
  @MinLength(8)
  motDePasse: string;

  @ApiProperty({ example: 'Jean' })
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'Kouassi' })
  @IsString()
  nom: string;

  @ApiProperty({ example: '+225 07 12 34 56 78', required: false })
  @IsString()
  @IsOptional()
  telephone?: string;

  @ApiProperty({ example: '1990-01-15', required: false })
  @IsDateString()
  @IsOptional()
  dateNaissance?: string;

  @ApiProperty({ enum: TypeUtilisateur, example: TypeUtilisateur.SPECTATEUR })
  @IsEnum(TypeUtilisateur)
  typeUtilisateur: TypeUtilisateur;

  @ApiProperty({ example: 'CI', required: false })
  @IsString()
  @IsOptional()
  codePays?: string;

  @ApiProperty({ example: 'fr', required: false })
  @IsString()
  @IsOptional()
  codeLangue?: string;
}
