import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inscription } from './inscription.entity';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';

@Injectable()
export class InscriptionService {
  constructor(
    @InjectRepository(Inscription)
    private readonly inscriptionRepository: Repository<Inscription>,
  ) {}

  async create(dto: CreateInscriptionDto): Promise<Inscription> {
    const result = await this.inscriptionRepository
      .createQueryBuilder()
      .insert()
      .into(Inscription)
      .values(dto)
      .returning('*')
      .execute();
    return this.findOne(result.identifiers[0].id);
  }

  findAll(): Promise<Inscription[]> {
    return this.inscriptionRepository
      .createQueryBuilder('inscription')
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .getMany();
  }

  async findOne(id: number): Promise<Inscription> {
    const inscription = await this.inscriptionRepository
      .createQueryBuilder('inscription')
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .where('inscription.id = :id', { id })
      .getOne();
    if (!inscription) throw new NotFoundException(`Inscription #${id} introuvable`);
    return inscription;
  }

  async update(id: number, dto: UpdateInscriptionDto): Promise<Inscription> {
    await this.findOne(id);
    await this.inscriptionRepository
      .createQueryBuilder()
      .update(Inscription)
      .set(dto)
      .where('id = :id', { id })
      .execute();
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.inscriptionRepository
      .createQueryBuilder()
      .delete()
      .from(Inscription)
      .where('id = :id', { id })
      .execute();
  }
}
