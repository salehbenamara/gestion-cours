import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateCoursDto {
  @ApiPropertyOptional({ example: 'Introduction à NestJS' })
  @IsOptional()
  @IsString()
  titre?: string;

  @ApiPropertyOptional({ example: 'Cours sur le framework NestJS' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 30 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  nombreHeures?: number;
}
