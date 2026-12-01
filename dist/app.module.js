"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const etudiant_module_1 = require("./etudiant/etudiant.module");
const cours_module_1 = require("./cours/cours.module");
const inscription_module_1 = require("./inscription/inscription.module");
const etudiant_entity_1 = require("./etudiant/etudiant.entity");
const cours_entity_1 = require("./cours/cours.entity");
const inscription_entity_1 = require("./inscription/inscription.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST', 'localhost'),
                    port: config.get('DB_PORT', 5432),
                    username: config.get('DB_USERNAME', 'postgres'),
                    password: config.get('DB_PASSWORD', 'postgres'),
                    database: config.get('DB_NAME', 'lab03'),
                    entities: [etudiant_entity_1.Etudiant, cours_entity_1.Cours, inscription_entity_1.Inscription],
                    synchronize: true,
                }),
            }),
            etudiant_module_1.EtudiantModule,
            cours_module_1.CoursModule,
            inscription_module_1.InscriptionModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map