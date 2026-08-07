import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { LoginRequest } from '../../../core/models/user.model';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  identifiants: LoginRequest = { pseudo: '', motDePasse: '' };
  messageErreur = signal<string | null>(null);
  enCours = signal(false);

  constructor(private authService: Auth, private router: Router) {}

  seConnecter() {
    this.messageErreur.set(null);
    this.enCours.set(true);

    this.authService.connecter(this.identifiants).subscribe({
      next: () => {
        this.enCours.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.enCours.set(false);
        this.messageErreur.set('Pseudo ou mot de passe incorrect');
      }
    });
  }
}
