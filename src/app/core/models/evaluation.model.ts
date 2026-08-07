export interface Evaluation {
  id: number;
  note: number;
  commentaire?: string;
  titreProjet: string;
  pseudoJury: string;
}

export interface EvaluationRequest {
  idProjet: number;
  note: number;
  commentaire?: string;
}
