"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EtudiantService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const etudiant_entity_1 = require("./etudiant.entity");
let EtudiantService = class EtudiantService {
    constructor(etudiantRepository) {
        this.etudiantRepository = etudiantRepository;
    }
    async create(dto) {
        const result = await this.etudiantRepository
            .createQueryBuilder()
            .insert()
            .into(etudiant_entity_1.Etudiant)
            .values(dto)
            .returning('*')
            .execute();
        return this.findOne(result.identifiers[0].id);
    }
    findAll() {
        return this.etudiantRepository
            .createQueryBuilder('etudiant')
            .getMany();
    }
    async findOne(id) {
        const etudiant = await this.etudiantRepository
            .createQueryBuilder('etudiant')
            .where('etudiant.id = :id', { id })
            .getOne();
        if (!etudiant)
            throw new common_1.NotFoundException(`Etudiant #${id} introuvable`);
        return etudiant;
    }
    async update(id, dto) {
        await this.findOne(id);
        await this.etudiantRepository
            .createQueryBuilder()
            .update(etudiant_entity_1.Etudiant)
            .set(dto)
            .where('id = :id', { id })
            .execute();
        return this.findOne(id);
    }
    async remove(id) {
        await this.findOne(id);
        await this.etudiantRepository
            .createQueryBuilder()
            .delete()
            .from(etudiant_entity_1.Etudiant)
            .where('id = :id', { id })
            .execute();
    }
};
exports.EtudiantService = EtudiantService;
exports.EtudiantService = EtudiantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(etudiant_entity_1.Etudiant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EtudiantService);
//# sourceMappingURL=etudiant.service.js.map