import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Inscription } from '../inscription/inscription.entity';

@Entity()
export class Etudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @Column({ unique: true })
  email: string;

  @OneToMany(() => Inscription, (inscription) => inscription.etudiant)
  inscriptions: Inscription[];
}
