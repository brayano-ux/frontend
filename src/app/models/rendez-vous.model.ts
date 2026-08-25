export type StatutRendezVous = 'CONFIRME' | 'ANNULE';

export interface RendezVous {
  id: number;
  patientId: number;
  patientNomComplet: string;
  hopitalId: number;
  hopitalNom: string;
  date: string;
  heure: string;
  statut: StatutRendezVous;
  dateCreation: string;
  dateDerniereModification: string;
}

export interface RendezVousRequest {
  patientId: number;
  hopitalId: number;
  date: string;
  heure: string;
}

export interface Statistiques {
  nombrePatients: number;
  nombreHopitaux: number;
  nombreRendezVous: number;
}
