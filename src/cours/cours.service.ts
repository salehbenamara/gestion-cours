import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto): Promise<Cours> {
    const cours = this.coursRepository.create(dto);
    return this.coursRepository.save(cours);
  }

  findAll(): Promise<Cours[]> {
    return this.coursRepository.find();
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.coursRepository.findOne({ where: { id } });
    if (!cours) throw new NotFoundException(`Cours #${id} introuvable`);
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto): Promise<Cours> {
    const cours = await this.findOne(id);
    Object.assign(cours, dto);
    return this.coursRepository.save(cours);
  }

  async remove(id: number): Promise<void> {
    const cours = await this.findOne(id);
    await this.coursRepository.remove(cours);
  }
}
