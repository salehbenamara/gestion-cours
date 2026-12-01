import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'Introduction à NestJS' })
  @IsNotEmpty()
  @IsString()
  titre: string;

  @ApiPropertyOptional({ example: 'Cours sur le framework NestJS' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 30 })
  @IsNumber()
  @Min(1)
  nombreHeures: number;
}
