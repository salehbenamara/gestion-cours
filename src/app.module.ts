import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursModule } from './cours/cours.module';
import { InscriptionModule } from './inscription/inscription.module';
import { Etudiant } from './etudiant/etudiant.entity';
import { Cours } from './cours/cours.entity';
import { Inscription } from './inscription/inscription.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_NAME', 'lab03'),
        entities: [Etudiant, Cours, Inscription],
        synchronize: true,
      }),
    }),
    EtudiantModule,
    CoursModule,
    InscriptionModule,
  ],
})
export class AppModule {}
