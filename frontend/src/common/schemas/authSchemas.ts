import type { UserRole } from '../enums/userRoles';

export interface AuthSignUpSchema {
  firstName: string;
  lastName: string;
  termsOfService: boolean;
  role: UserRole;
  email: string;
  password: string;
}

export interface AuthSignInSchema {
  email: string;
  password: string;
}
