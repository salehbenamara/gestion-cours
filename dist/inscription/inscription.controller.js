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
exports.InscriptionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const inscription_service_1 = require("./inscription.service");
const create_inscription_dto_1 = require("./dto/create-inscription.dto");
const update_inscription_dto_1 = require("./dto/update-inscription.dto");
let InscriptionController = class InscriptionController {
    constructor(inscriptionService) {
        this.inscriptionService = inscriptionService;
    }
    create(dto) {
        return this.inscriptionService.create(dto);
    }
    findAll() {
        return this.inscriptionService.findAll();
    }
    findOne(id) {
        return this.inscriptionService.findOne(id);
    }
    update(id, dto) {
        return this.inscriptionService.update(id, dto);
    }
    remove(id) {
        return this.inscriptionService.remove(id);
    }
};
exports.InscriptionController = InscriptionController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer une inscription' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Inscription créée avec succès' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_inscription_dto_1.CreateInscriptionDto]),
    __metadata("design:returntype", void 0)
], InscriptionController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister toutes les inscriptions (avec étudiant et cours)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InscriptionController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer une inscription par ID (avec étudiant et cours)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InscriptionController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Modifier une inscription' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_inscription_dto_1.UpdateInscriptionDto]),
    __metadata("design:returntype", void 0)
], InscriptionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer une inscription' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InscriptionController.prototype, "remove", null);
exports.InscriptionController = InscriptionController = __decorate([
    (0, swagger_1.ApiTags)('Inscriptions'),
    (0, common_1.Controller)('inscriptions'),
    __metadata("design:paramtypes", [inscription_service_1.InscriptionService])
], InscriptionController);
//# sourceMappingURL=inscription.controller.js.map