import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { RegisterRequest, Role } from '../../../core/models/user.model';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  nouvelUtilisateur: RegisterRequest = { pseudo: '', motDePasse: '', role: 'ROLE_PARTICIPANT' };
  messageErreur = signal<string | null>(null);
  enCours = signal(false);

  rolesDisponibles: { valeur: Role; libelle: string }[] = [
    { valeur: 'ROLE_PARTICIPANT', libelle: 'Participant' },
    { valeur: 'ROLE_JURY', libelle: 'Jury' },
    { valeur: 'ROLE_ADMIN', libelle: 'Administrateur' }
  ];

  constructor(private authService: Auth, private router: Router) {}

  sInscrire() {
    this.messageErreur.set(null);
    this.enCours.set(true);

    this.authService.inscrire(this.nouvelUtilisateur).subscribe({
      next: () => {
        this.enCours.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set(err.error?.message || 'Ce pseudo est deja utilise');
      }
    });
  }
}
