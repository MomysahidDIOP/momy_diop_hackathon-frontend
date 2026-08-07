import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest, Role } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private cleStockageJeton = 'hackathon_jeton';
  private cleStockagePseudo = 'hackathon_pseudo';
  private cleStockageRole = 'hackathon_role';

  utilisateurConnecte = signal<{ pseudo: string; role: Role } | null>(this.chargerDepuisStockage());
  estConnecte = computed(() => this.utilisateurConnecte() !== null);

  constructor(private http: HttpClient) {}

  inscrire(requete: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, requete)
      .pipe(tap(reponse => this.enregistrerSession(reponse)));
  }

  connecter(requete: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, requete)
      .pipe(tap(reponse => this.enregistrerSession(reponse)));
  }

  deconnecter(): void {
    localStorage.removeItem(this.cleStockageJeton);
    localStorage.removeItem(this.cleStockagePseudo);
    localStorage.removeItem(this.cleStockageRole);
    this.utilisateurConnecte.set(null);
  }

  obtenirJeton(): string | null {
    return localStorage.getItem(this.cleStockageJeton);
  }

  private enregistrerSession(reponse: AuthResponse): void {
    localStorage.setItem(this.cleStockageJeton, reponse.jeton);
    localStorage.setItem(this.cleStockagePseudo, reponse.pseudo);
    localStorage.setItem(this.cleStockageRole, reponse.role);
    this.utilisateurConnecte.set({ pseudo: reponse.pseudo, role: reponse.role });
  }

  private chargerDepuisStockage(): { pseudo: string; role: Role } | null {
    const jeton = localStorage.getItem(this.cleStockageJeton);
    const pseudo = localStorage.getItem(this.cleStockagePseudo);
    const role = localStorage.getItem(this.cleStockageRole) as Role | null;

    if (jeton && pseudo && role) {
      return { pseudo, role };
    }
    return null;
  }
}
