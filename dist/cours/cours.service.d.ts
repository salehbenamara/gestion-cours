import { Repository } from 'typeorm';
import { Cours } from './cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
export declare class CoursService {
    private readonly coursRepository;
    constructor(coursRepository: Repository<Cours>);
    create(dto: CreateCoursDto): Promise<Cours>;
    findAll(): Promise<Cours[]>;
    findOne(id: number): Promise<Cours>;
    update(id: number, dto: UpdateCoursDto): Promise<Cours>;
    remove(id: number): Promise<void>;
}
