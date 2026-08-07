import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LeaderboardApi } from '../../../core/services/leaderboard';

@Component({
  selector: 'app-leaderboard',
  imports: [RouterLink],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css'
})
export class Leaderboard {

  classementResource;

  constructor(private leaderboardApi: LeaderboardApi) {
    this.classementResource = this.leaderboardApi.obtenirClassement();
  }
}
