import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProjectApi } from '../../../core/services/project';
import { ProjectRequest } from '../../../core/models/project.model';

@Component({
  selector: 'app-projects',
  imports: [FormsModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  nouveauProjet: ProjectRequest = { titre: '', description: '', lienGithub: '' };
  messageErreur = signal<string | null>(null);
  messageSucces = signal<string | null>(null);
  enCours = signal(false);
  idEnModification = signal<number | null>(null);

  projetsResource;

  constructor(private projectApi: ProjectApi) {
    this.projetsResource = this.projectApi.listerProjets();
  }

  soumettreProjet() {
    this.messageErreur.set(null);
    this.messageSucces.set(null);
    this.enCours.set(true);

    this.projectApi.soumettreProjet(this.nouveauProjet).subscribe({
      next: () => {
        this.enCours.set(false);
        this.messageSucces.set('Projet soumis avec succes');
        this.nouveauProjet = { titre: '', description: '', lienGithub: '' };
        this.projetsResource.reload();
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set(err.error?.message || 'Impossible de soumettre le projet');
      }
    });
  }

  activerModification(projet: { id: number; titre: string; description: string; lienGithub?: string }) {
    this.idEnModification.set(projet.id);
    this.nouveauProjet = {
      titre: projet.titre,
      description: projet.description,
      lienGithub: projet.lienGithub || ''
    };
  }

  annulerModification() {
    this.idEnModification.set(null);
    this.nouveauProjet = { titre: '', description: '', lienGithub: '' };
  }

  enregistrerModification() {
    const id = this.idEnModification();
    if (!id) return;

    this.messageErreur.set(null);
    this.enCours.set(true);

    this.projectApi.modifierProjet(id, this.nouveauProjet).subscribe({
      next: () => {
        this.enCours.set(false);
        this.messageSucces.set('Projet modifie avec succes');
        this.idEnModification.set(null);
        this.nouveauProjet = { titre: '', description: '', lienGithub: '' };
        this.projetsResource.reload();
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set(err.error?.message || 'Impossible de modifier le projet');
      }
    });
  }
}
