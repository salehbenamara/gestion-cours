import { Inscription } from '../inscription/inscription.entity';
export declare class Cours {
    id: number;
    titre: string;
    description: string;
    nombreHeures: number;
    inscriptions: Inscription[];
}
