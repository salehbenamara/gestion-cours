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

  async create(dto: CreateCoursDto): Promise<Cours> {
    const result = await this.coursRepository
      .createQueryBuilder()
      .insert()
      .into(Cours)
      .values(dto)
      .returning('*')
      .execute();
    return this.findOne(result.identifiers[0].id);
  }

  findAll(): Promise<Cours[]> {
    return this.coursRepository
      .createQueryBuilder('cours')
      .getMany();
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.coursRepository
      .createQueryBuilder('cours')
      .where('cours.id = :id', { id })
      .getOne();
    if (!cours) throw new NotFoundException(`Cours #${id} introuvable`);
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto): Promise<Cours> {
    await this.findOne(id);
    await this.coursRepository
      .createQueryBuilder()
      .update(Cours)
      .set(dto)
      .where('id = :id', { id })
      .execute();
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.coursRepository
      .createQueryBuilder()
      .delete()
      .from(Cours)
      .where('id = :id', { id })
      .execute();
  }
}
