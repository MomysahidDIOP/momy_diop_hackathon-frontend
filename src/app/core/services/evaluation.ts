import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { Evaluation, EvaluationRequest } from '../models/evaluation.model';

@Injectable({
  providedIn: 'root'
})
export class EvaluationApi {

  constructor(private http: HttpClient) {}

  listerEvaluationsDuProjet(idProjet: () => number | undefined) {
    return rxResource({
      params: () => ({ id: idProjet() }),
      stream: ({ params }) => {
        if (!params.id) {
          throw new Error('Identifiant projet manquant');
        }
        return this.http.get<Evaluation[]>(`${environment.apiUrl}/jury/projects/${params.id}`);
      }
    });
  }

  noterProjet(requete: EvaluationRequest) {
    return this.http.post<Evaluation>(`${environment.apiUrl}/jury/evaluations`, requete);
  }
}
