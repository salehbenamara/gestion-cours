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

  create(dto: CreateInscriptionDto): Promise<Inscription> {
    const inscription = this.inscriptionRepository.create(dto);
    return this.inscriptionRepository.save(inscription);
  }

  findAll(): Promise<Inscription[]> {
    return this.inscriptionRepository.find({
      relations: { etudiant: true, cours: true },
    });
  }

  async findOne(id: number): Promise<Inscription> {
    const inscription = await this.inscriptionRepository.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) throw new NotFoundException(`Inscription #${id} introuvable`);
    return inscription;
  }

  async update(id: number, dto: UpdateInscriptionDto): Promise<Inscription> {
    const inscription = await this.inscriptionRepository.findOne({ where: { id } });
    if (!inscription) throw new NotFoundException(`Inscription #${id} introuvable`);
    Object.assign(inscription, dto);
    await this.inscriptionRepository.save(inscription);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const inscription = await this.inscriptionRepository.findOne({ where: { id } });
    if (!inscription) throw new NotFoundException(`Inscription #${id} introuvable`);
    await this.inscriptionRepository.remove(inscription);
  }
}
