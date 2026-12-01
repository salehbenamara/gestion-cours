import { Controller, Get, Post, Body, Param, Delete, Put, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un cours' })
  @ApiResponse({ status: 201, description: 'Cours créé avec succès' })
  create(@Body() dto: CreateCoursDto) {
    return this.coursService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les cours' })
  findAll() {
    return this.coursService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un cours par ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modifier un cours' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursDto) {
    return this.coursService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un cours' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.remove(id);
  }
}
