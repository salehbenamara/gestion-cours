import { Repository } from 'typeorm';
import { Inscription } from './inscription.entity';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';
export declare class InscriptionService {
    private readonly inscriptionRepository;
    constructor(inscriptionRepository: Repository<Inscription>);
    create(dto: CreateInscriptionDto): Promise<Inscription>;
    findAll(): Promise<Inscription[]>;
    findOne(id: number): Promise<Inscription>;
    update(id: number, dto: UpdateInscriptionDto): Promise<Inscription>;
    remove(id: number): Promise<void>;
}
