import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EvaluationApi } from '../../../core/services/evaluation';
import { ProjectApi } from '../../../core/services/project';
import { EvaluationRequest } from '../../../core/models/evaluation.model';

@Component({
  selector: 'app-evaluation',
  imports: [FormsModule, RouterLink],
  templateUrl: './evaluation.html',
  styleUrl: './evaluation.css'
})
export class Evaluation {

  nouvelleNote: EvaluationRequest = { idProjet: 0, note: 0, commentaire: '' };
  messageErreur = signal<string | null>(null);
  messageSucces = signal<string | null>(null);
  enCours = signal(false);

  projetsResource;

  constructor(private evaluationApi: EvaluationApi, private projectApi: ProjectApi) {
    this.projetsResource = this.projectApi.listerProjets();
  }

  noterProjet() {
    if (!this.nouvelleNote.idProjet) {
      this.messageErreur.set('Veuillez selectionner un projet');
      return;
    }

    this.messageErreur.set(null);
    this.messageSucces.set(null);
    this.enCours.set(true);

    this.evaluationApi.noterProjet(this.nouvelleNote).subscribe({
      next: () => {
        this.enCours.set(false);
        this.messageSucces.set('Evaluation enregistree avec succes');
        this.nouvelleNote = { idProjet: 0, note: 0, commentaire: '' };
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set(err.error?.message || 'Impossible d\'enregistrer l\'evaluation');
      }
    });
  }
}
