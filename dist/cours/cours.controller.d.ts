import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
export declare class CoursController {
    private readonly coursService;
    constructor(coursService: CoursService);
    create(dto: CreateCoursDto): Promise<import("./cours.entity").Cours>;
    findAll(): Promise<import("./cours.entity").Cours[]>;
    findOne(id: number): Promise<import("./cours.entity").Cours>;
    update(id: number, dto: UpdateCoursDto): Promise<import("./cours.entity").Cours>;
    remove(id: number): Promise<void>;
}
