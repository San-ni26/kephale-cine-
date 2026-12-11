import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsArray,
  IsEnum,
  IsBoolean,
  IsDateString,
} from 'class-validator';

export enum StatutPublication {
  BROUILLON = 'BROUILLON',
  EN_REVIEW = 'EN_REVIEW',
  PUBLIE = 'PUBLIE',
  ARCHIVE = 'ARCHIVE',
}

export class CreateFilmDto {
  @ApiProperty({ example: 'Touki Bouki' })
  @IsString()
  titrePrincipal: string;

  @ApiProperty({ example: 'The Journey of the Hyena', required: false })
  @IsString()
  @IsOptional()
  titreOriginal?: string;

  @ApiProperty({
    example: 'Un film révolutionnaire du cinéma africain...',
  })
  @IsString()
  synopsis: string;

  @ApiProperty({ example: 1973 })
  @IsInt()
  @Min(1888)
  @Max(2100)
  anneeProduction: number;

  @ApiProperty({ example: 95 })
  @IsInt()
  @Min(1)
  dureeTotale: number;

  @ApiProperty({ example: ['SN'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  codesPays?: string[];

  @ApiProperty({ example: ['wo', 'fr'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  codesLangues?: string[];

  @ApiProperty({ example: ['drama', 'adventure'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  genres?: string[];

  @ApiProperty({ example: '/posters/touki-bouki.jpg', required: false })
  @IsString()
  @IsOptional()
  posterUrl?: string;

  @ApiProperty({ example: '/banners/touki-bouki.jpg', required: false })
  @IsString()
  @IsOptional()
  bannerUrl?: string;

  @ApiProperty({ example: '/trailers/touki-bouki.mp4', required: false })
  @IsString()
  @IsOptional()
  trailerUrl?: string;

  @ApiProperty({ example: 13, required: false })
  @IsInt()
  @Min(0)
  @Max(18)
  @IsOptional()
  classificationAge?: number;

  @ApiProperty({ enum: StatutPublication, example: StatutPublication.BROUILLON })
  @IsEnum(StatutPublication)
  statutPublication: StatutPublication;

  @ApiProperty({ example: false })
  @IsBoolean()
  disponibleStreaming: boolean;

  @ApiProperty({ example: false })
  @IsBoolean()
  disponibleTelechargement: boolean;

  @ApiProperty({ example: '2024-01-15', required: false })
  @IsDateString()
  @IsOptional()
  dateSortie?: string;
}
