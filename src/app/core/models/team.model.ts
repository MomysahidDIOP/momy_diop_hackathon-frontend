export interface Membre {
  id: number;
  pseudo: string;
}

export interface Team {
  id: number;
  nom: string;
  creePar: string;
  membres: Membre[];
}

export interface TeamRequest {
  nom: string;
}
