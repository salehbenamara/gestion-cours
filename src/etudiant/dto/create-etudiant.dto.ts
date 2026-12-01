import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Dupont' })
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty({ example: 'Jean' })
  @IsNotEmpty()
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'jean.dupont@example.com' })
  @IsEmail()
  email: string;
}
