import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateInscriptionDto {
  @ApiProperty({ example: '2024-09-01' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 1, description: "ID de l'étudiant" })
  @IsInt()
  @IsNotEmpty()
  etudiantId: number;

  @ApiProperty({ example: 1, description: 'ID du cours' })
  @IsInt()
  @IsNotEmpty()
  coursId: number;
}
