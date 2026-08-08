import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AdminApi } from '../../../core/services/admin';
import { TeamApi } from '../../../core/services/team';
import { ProjectApi } from '../../../core/services/project';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

  messageErreur = signal<string | null>(null);
  messageSucces = signal<string | null>(null);

  utilisateursResource;
  equipesResource;
  projetsResource;

  constructor(
    private adminApi: AdminApi,
    private teamApi: TeamApi,
    private projectApi: ProjectApi
  ) {
    this.utilisateursResource = this.adminApi.listerUtilisateurs();
    this.equipesResource = this.teamApi.listerEquipes();
    this.projetsResource = this.projectApi.listerProjets();
  }

  supprimerUtilisateur(id: number) {
    this.adminApi.supprimerUtilisateur(id).subscribe({
      next: () => {
        this.messageSucces.set('Utilisateur supprime');
        this.utilisateursResource.reload();
      },
      error: (err: HttpErrorResponse) => this.messageErreur.set(err.error?.message || 'Suppression impossible')
    });
  }

  supprimerEquipe(id: number) {
    this.adminApi.supprimerEquipe(id).subscribe({
      next: () => {
        this.messageSucces.set('Equipe supprimee');
        this.equipesResource.reload();
      },
      error: (err: HttpErrorResponse) => this.messageErreur.set(err.error?.message || 'Suppression impossible')
    });
  }

  supprimerProjet(id: number) {
    this.adminApi.supprimerProjet(id).subscribe({
      next: () => {
        this.messageSucces.set('Projet supprime');
        this.projetsResource.reload();
      },
      error: (err: HttpErrorResponse) => this.messageErreur.set(err.error?.message || 'Suppression impossible')
    });
  }

  publierResultats() {
    this.adminApi.publierResultats().subscribe({
      next: () => this.messageSucces.set('Resultats publies avec succes'),
      error: () => this.messageErreur.set('Impossible de publier les resultats')
    });
  }
}
