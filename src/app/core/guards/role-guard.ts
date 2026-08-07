import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export function roleGuard(rolesAutorises: string[]): CanActivateFn {
  return () => {
    const authService = inject(Auth);
    const router = inject(Router);
    const utilisateur = authService.utilisateurConnecte();

    if (utilisateur && rolesAutorises.includes(utilisateur.role)) {
      return true;
    }

    router.navigate(['/dashboard']);
    return false;
  };
}
