import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { authGuard } from './core/guards/auth-guard';
import { Teams } from './features/teams/teams/teams';
import { Projects } from './features/projects/projects/projects';
import { Evaluation } from './features/evaluation/evaluation/evaluation';
import { Leaderboard } from './features/leaderboard/leaderboard/leaderboard';
import { Admin } from './features/admin/admin/admin';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard, canActivate:[authGuard] },
  { path: 'teams', component: Teams, canActivate:[authGuard] },
  { path: 'projects', component: Projects, canActivate:[authGuard] },
  { path: 'evaluation', component: Evaluation, canActivate:[authGuard] },
  { path: 'leaderboard', component: Leaderboard, canActivate:[authGuard] },
  { path: 'admin', component: Admin, canActivate:[authGuard] },


];

