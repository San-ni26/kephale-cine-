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
} from 'class-validator';
import { StatutPublication } from './create-film.dto';

export class CreateSerieDto {
  @ApiProperty({ example: 'C'est la vie' })
  @IsString()
  titrePrincipal: string;

  @ApiProperty({ example: 'Such is life', required: false })
  @IsString()
  @IsOptional()
  titreOriginal?: string;

  @ApiProperty({
    example: 'Une série emblématique de la télévision ivoirienne...',
  })
  @IsString()
  synopsis: string;

  @ApiProperty({ example: 2008 })
  @IsInt()
  @Min(1888)
  @Max(2100)
  anneeProduction: number;

  @ApiProperty({ example: ['CI'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  codesPays?: string[];

  @ApiProperty({ example: ['fr'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  codesLangues?: string[];

  @ApiProperty({ example: ['comedy', 'drama'], required: false })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  genres?: string[];

  @ApiProperty({ example: '/posters/cest-la-vie.jpg', required: false })
  @IsString()
  @IsOptional()
  posterUrl?: string;

  @ApiProperty({ example: '/banners/cest-la-vie.jpg', required: false })
  @IsString()
  @IsOptional()
  bannerUrl?: string;

  @ApiProperty({ example: 13, required: false })
  @IsInt()
  @Min(0)
  @Max(18)
  @IsOptional()
  classificationAge?: number;

  @ApiProperty({ enum: StatutPublication, example: StatutPublication.PUBLIE })
  @IsEnum(StatutPublication)
  statutPublication: StatutPublication;

  @ApiProperty({ example: true })
  @IsBoolean()
  disponibleStreaming: boolean;

  @ApiProperty({ example: false })
  @IsBoolean()
  enCours: boolean;
}
