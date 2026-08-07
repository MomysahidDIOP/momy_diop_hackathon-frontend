import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { Project, ProjectRequest } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectApi {

  constructor(private http: HttpClient) {}

  listerProjets() {
    return rxResource({
      stream: () => this.http.get<Project[]>(`${environment.apiUrl}/projects`)
    });
  }

  obtenirProjet(idProjet: () => number | undefined) {
    return rxResource({
      params: () => ({ id: idProjet() }),
      stream: ({ params }) => {
        if (!params.id) {
          throw new Error('Identifiant projet manquant');
        }
        return this.http.get<Project>(`${environment.apiUrl}/projects/${params.id}`);
      }
    });
  }

  soumettreProjet(requete: ProjectRequest) {
    return this.http.post<Project>(`${environment.apiUrl}/projects`, requete);
  }

  modifierProjet(idProjet: number, requete: ProjectRequest) {
    return this.http.put<Project>(`${environment.apiUrl}/projects/${idProjet}`, requete);
  }
}
