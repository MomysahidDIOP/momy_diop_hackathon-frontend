import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TeamApi } from '../../../core/services/team';
import { Auth } from '../../../core/services/auth';
import { TeamRequest } from '../../../core/models/team.model';

@Component({
  selector: 'app-teams',
  imports: [FormsModule, RouterLink],
  templateUrl: './teams.html',
  styleUrl: './teams.css'
})
export class Teams {

  nouvelleEquipe: TeamRequest = { nom: '' };
  messageErreur = signal<string | null>(null);
  enCours = signal(false);

  equipesResource;

  constructor(private teamApi: TeamApi, public authService: Auth) {
    this.equipesResource = this.teamApi.listerEquipes();
  }

  creerEquipe() {
    this.messageErreur.set(null);
    this.enCours.set(true);

    this.teamApi.creerEquipe(this.nouvelleEquipe).subscribe({
      next: () => {
        this.enCours.set(false);
        this.nouvelleEquipe = { nom: '' };
        this.equipesResource.reload();
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set(err.error?.message || 'Impossible de creer l\'equipe');
      }
    });
  }

  rejoindreEquipe(idEquipe: number) {
    this.messageErreur.set(null);

    this.teamApi.rejoindreEquipe(idEquipe).subscribe({
      next: () => this.equipesResource.reload(),
      error: (err) => this.messageErreur.set(err.error?.message || 'Impossible de rejoindre l\'equipe')
    });
  }

  quitterEquipe() {
    this.messageErreur.set(null);

    this.teamApi.quitterEquipe().subscribe({
      next: () => this.equipesResource.reload(),
      error: (err) => this.messageErreur.set(err.error?.message || 'Impossible de quitter l\'equipe')
    });
  }

  faitPartieDeLequipe(equipe: { membres: { pseudo: string }[] }): boolean {
    const pseudoConnecte = this.authService.utilisateurConnecte()?.pseudo;
    return equipe.membres.some(m => m.pseudo === pseudoConnecte);
  }
}
