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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inscription = void 0;
const typeorm_1 = require("typeorm");
const etudiant_entity_1 = require("../etudiant/etudiant.entity");
const cours_entity_1 = require("../cours/cours.entity");
let Inscription = class Inscription {
};
exports.Inscription = Inscription;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Inscription.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], Inscription.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => etudiant_entity_1.Etudiant, (etudiant) => etudiant.inscriptions, { eager: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'etudiantId' }),
    __metadata("design:type", etudiant_entity_1.Etudiant)
], Inscription.prototype, "etudiant", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Inscription.prototype, "etudiantId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cours_entity_1.Cours, (cours) => cours.inscriptions, { eager: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'coursId' }),
    __metadata("design:type", cours_entity_1.Cours)
], Inscription.prototype, "cours", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Inscription.prototype, "coursId", void 0);
exports.Inscription = Inscription = __decorate([
    (0, typeorm_1.Entity)()
], Inscription);
//# sourceMappingURL=inscription.entity.js.map