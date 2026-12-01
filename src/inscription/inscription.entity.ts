import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Etudiant } from '../etudiant/etudiant.entity';
import { Cours } from '../cours/cours.entity';

@Entity()
export class Inscription {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Etudiant;

  @Column()
  etudiantId: number;

  @ManyToOne(() => Cours, (cours) => cours.inscriptions, { eager: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coursId' })
  cours: Cours;

  @Column()
  coursId: number;
}
