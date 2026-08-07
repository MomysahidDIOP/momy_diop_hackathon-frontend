export interface Project {
  id: number;
  titre: string;
  description: string;
  lienGithub?: string;
  idEquipe: number;
  nomEquipe: string;
}

export interface ProjectRequest {
  titre: string;
  description: string;
  lienGithub?: string;
}
