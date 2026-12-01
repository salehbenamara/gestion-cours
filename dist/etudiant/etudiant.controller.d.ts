import { EtudiantService } from './etudiant.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
export declare class EtudiantController {
    private readonly etudiantService;
    constructor(etudiantService: EtudiantService);
    create(dto: CreateEtudiantDto): Promise<import("./etudiant.entity").Etudiant>;
    findAll(): Promise<import("./etudiant.entity").Etudiant[]>;
    findOne(id: number): Promise<import("./etudiant.entity").Etudiant>;
    update(id: number, dto: UpdateEtudiantDto): Promise<import("./etudiant.entity").Etudiant>;
    remove(id: number): Promise<void>;
}
