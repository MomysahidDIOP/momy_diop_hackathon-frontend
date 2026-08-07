import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { Team, TeamRequest } from '../models/team.model';

@Injectable({
  providedIn: 'root'
})
export class TeamApi {

  constructor(private http: HttpClient) {}

  listerEquipes() {
    return rxResource({
      stream: () => this.http.get<Team[]>(`${environment.apiUrl}/teams`)
    });
  }

  obtenirEquipe(idEquipe: () => number | undefined) {
    return rxResource({
      params: () => ({ id: idEquipe() }),
      stream: ({ params }) => {
        if (!params.id) {
          throw new Error('Identifiant equipe manquant');
        }
        return this.http.get<Team>(`${environment.apiUrl}/teams/${params.id}`);
      }
    });
  }

  creerEquipe(requete: TeamRequest) {
    return this.http.post<Team>(`${environment.apiUrl}/teams`, requete);
  }

  rejoindreEquipe(idEquipe: number) {
    return this.http.post<Team>(`${environment.apiUrl}/teams/${idEquipe}/join`, {});
  }

  quitterEquipe() {
    return this.http.delete<void>(`${environment.apiUrl}/teams/leave`);
  }
}
