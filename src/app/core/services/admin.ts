import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { AdminUser } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminApi {

  constructor(private http: HttpClient) {}

  listerUtilisateurs() {
    return rxResource({
      stream: () => this.http.get<AdminUser[]>(`${environment.apiUrl}/admin/users`)
    });
  }

  supprimerUtilisateur(id: number) {
    return this.http.delete<void>(`${environment.apiUrl}/admin/users/${id}`);
  }

  supprimerEquipe(id: number) {
    return this.http.delete<void>(`${environment.apiUrl}/admin/teams/${id}`);
  }

  supprimerProjet(id: number) {
    return this.http.delete<void>(`${environment.apiUrl}/admin/projects/${id}`);
  }

  publierResultats() {
    return this.http.post<{ resultatsPublies: boolean }>(`${environment.apiUrl}/admin/publish-results`, {});
  }
}
