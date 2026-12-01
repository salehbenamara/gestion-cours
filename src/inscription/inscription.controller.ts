import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { InscriptionService } from './inscription.service';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';

@ApiTags('Inscriptions')
@Controller('inscriptions')
export class InscriptionController {
  constructor(private readonly inscriptionService: InscriptionService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une inscription' })
  @ApiResponse({ status: 201, description: 'Inscription créée avec succès' })
  create(@Body() dto: CreateInscriptionDto) {
    return this.inscriptionService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les inscriptions (avec étudiant et cours)' })
  findAll() {
    return this.inscriptionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une inscription par ID (avec étudiant et cours)' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inscriptionService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modifier une inscription' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateInscriptionDto) {
    return this.inscriptionService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une inscription' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inscriptionService.remove(id);
  }
}
