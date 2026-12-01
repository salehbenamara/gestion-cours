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
exports.CoursService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cours_entity_1 = require("./cours.entity");
let CoursService = class CoursService {
    constructor(coursRepository) {
        this.coursRepository = coursRepository;
    }
    create(dto) {
        const cours = this.coursRepository.create(dto);
        return this.coursRepository.save(cours);
    }
    findAll() {
        return this.coursRepository.find();
    }
    async findOne(id) {
        const cours = await this.coursRepository.findOne({ where: { id } });
        if (!cours)
            throw new common_1.NotFoundException(`Cours #${id} introuvable`);
        return cours;
    }
    async update(id, dto) {
        const cours = await this.findOne(id);
        Object.assign(cours, dto);
        return this.coursRepository.save(cours);
    }
    async remove(id) {
        const cours = await this.findOne(id);
        await this.coursRepository.remove(cours);
    }
};
exports.CoursService = CoursService;
exports.CoursService = CoursService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cours_entity_1.Cours)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CoursService);
//# sourceMappingURL=cours.service.js.map