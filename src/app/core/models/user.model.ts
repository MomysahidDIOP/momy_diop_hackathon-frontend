export type Role = 'ROLE_ADMIN' | 'ROLE_PARTICIPANT' | 'ROLE_JURY';

export interface AuthResponse {
  jeton: string;
  pseudo: string;
  role: Role;
}

export interface RegisterRequest {
  pseudo: string;
  motDePasse: string;
  role?: Role;
}

export interface LoginRequest {
  pseudo: string;
  motDePasse: string;
}
