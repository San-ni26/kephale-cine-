import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max } from 'class-validator';

export class CreateProfilSpectateurDto {
  @ApiProperty({ example: 'Papa' })
  @IsString()
  nomProfil: string;

  @ApiProperty({ example: '/avatars/papa.png', required: false })
  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @ApiProperty({ example: false })
  @IsBoolean()
  estEnfant: boolean;

  @ApiProperty({ example: 13, required: false })
  @IsInt()
  @Min(0)
  @Max(18)
  @IsOptional()
  ageMinimum?: number;

  @ApiProperty({ example: '1234', required: false })
  @IsString()
  @IsOptional()
  codePin?: string;
}
