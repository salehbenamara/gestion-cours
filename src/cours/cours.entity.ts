import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Inscription } from '../inscription/inscription.entity';

@Entity()
export class Cours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titre: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  nombreHeures: number;

  @OneToMany(() => Inscription, (inscription) => inscription.cours)
  inscriptions: Inscription[];
}
