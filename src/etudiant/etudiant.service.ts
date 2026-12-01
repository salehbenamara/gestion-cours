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

  create(dto: CreateEtudiantDto): Promise<Etudiant> {
    const etudiant = this.etudiantRepository.create(dto);
    return this.etudiantRepository.save(etudiant);
  }

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository.find();
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository.findOne({ where: { id } });
    if (!etudiant) throw new NotFoundException(`Etudiant #${id} introuvable`);
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant> {
    const etudiant = await this.findOne(id);
    Object.assign(etudiant, dto);
    return this.etudiantRepository.save(etudiant);
  }

  async remove(id: number): Promise<void> {
    const etudiant = await this.findOne(id);
    await this.etudiantRepository.remove(etudiant);
  }
}
