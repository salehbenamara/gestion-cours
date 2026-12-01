import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
  ) {}

  async create(dto: CreateEtudiantDto): Promise<Etudiant> {
    const result = await this.etudiantRepository
      .createQueryBuilder()
      .insert()
      .into(Etudiant)
      .values(dto)
      .returning('*')
      .execute();
    return this.findOne(result.identifiers[0].id);
  }

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository
      .createQueryBuilder('etudiant')
      .getMany();
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository
      .createQueryBuilder('etudiant')
      .where('etudiant.id = :id', { id })
      .getOne();
    if (!etudiant) throw new NotFoundException(`Etudiant #${id} introuvable`);
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant> {
    await this.findOne(id);
    await this.etudiantRepository
      .createQueryBuilder()
      .update(Etudiant)
      .set(dto)
      .where('id = :id', { id })
      .execute();
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.etudiantRepository
      .createQueryBuilder()
      .delete()
      .from(Etudiant)
      .where('id = :id', { id })
      .execute();
  }
}
