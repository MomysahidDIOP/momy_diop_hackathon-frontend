import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { LeaderboardEntry } from '../models/leaderboard.model';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardApi {

  constructor(private http: HttpClient) {}

  obtenirClassement() {
    return rxResource({
      stream: () => this.http.get<LeaderboardEntry[]>(`${environment.apiUrl}/leaderboard`)
    });
  }
}
