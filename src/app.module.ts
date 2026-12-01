import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursModule } from './cours/cours.module';
import { InscriptionModule } from './inscription/inscription.module';
import { Etudiant } from './etudiant/etudiant.entity';
import { Cours } from './cours/cours.entity';
import { Inscription } from './inscription/inscription.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'lab03',
      entities: [Etudiant, Cours, Inscription],
      synchronize: true,
    }),
    EtudiantModule,
    CoursModule,
    InscriptionModule,
  ],
})
export class AppModule {}
