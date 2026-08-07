import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const jwtInterceptor: HttpInterceptorFn = (requete, suivant) => {
  const authService = inject(Auth);
  const jeton = authService.obtenirJeton();

  if (jeton) {
    const requeteAvecJeton = requete.clone({
      setHeaders: { Authorization: `Bearer ${jeton}` }
    });
    return suivant(requeteAvecJeton);
  }

  return suivant(requete);
};
