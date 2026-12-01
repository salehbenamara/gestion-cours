import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
export declare class EtudiantService {
    private readonly etudiantRepository;
    constructor(etudiantRepository: Repository<Etudiant>);
    create(dto: CreateEtudiantDto): Promise<Etudiant>;
    findAll(): Promise<Etudiant[]>;
    findOne(id: number): Promise<Etudiant>;
    update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant>;
    remove(id: number): Promise<void>;
}
