import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Inscription } from './inscription.entity';
import { InscriptionService } from './inscription.service';
import { InscriptionController } from './inscription.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Inscription])],
  providers: [InscriptionService],
  controllers: [InscriptionController],
})
export class InscriptionModule {}
