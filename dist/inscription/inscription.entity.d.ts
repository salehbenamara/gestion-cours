import { Etudiant } from '../etudiant/etudiant.entity';
import { Cours } from '../cours/cours.entity';
export declare class Inscription {
    id: number;
    date: string;
    etudiant: Etudiant;
    etudiantId: number;
    cours: Cours;
    coursId: number;
}
