import { Inscription } from '../inscription/inscription.entity';
export declare class Etudiant {
    id: number;
    nom: string;
    prenom: string;
    email: string;
    inscriptions: Inscription[];
}
