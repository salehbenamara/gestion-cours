import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EtudiantService } from './etudiant.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@ApiTags('Etudiants')
@Controller('etudiants')
export class EtudiantController {
  constructor(private readonly etudiantService: EtudiantService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un étudiant' })
  @ApiResponse({ status: 201, description: 'Étudiant créé avec succès' })
  create(@Body() dto: CreateEtudiantDto) {
    return this.etudiantService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les étudiants' })
  findAll() {
    return this.etudiantService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un étudiant par ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modifier un étudiant' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEtudiantDto) {
    return this.etudiantService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un étudiant' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantService.remove(id);
  }
}
