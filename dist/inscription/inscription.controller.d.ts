import { InscriptionService } from './inscription.service';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';
export declare class InscriptionController {
    private readonly inscriptionService;
    constructor(inscriptionService: InscriptionService);
    create(dto: CreateInscriptionDto): Promise<import("./inscription.entity").Inscription>;
    findAll(): Promise<import("./inscription.entity").Inscription[]>;
    findOne(id: number): Promise<import("./inscription.entity").Inscription>;
    update(id: number, dto: UpdateInscriptionDto): Promise<import("./inscription.entity").Inscription>;
    remove(id: number): Promise<void>;
}
