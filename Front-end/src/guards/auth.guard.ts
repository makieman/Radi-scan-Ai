import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../services/types';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const userRole = authService.currentUserRole();
  const expectedRoles = route.data['role'];

  if (!userRole || (Array.isArray(expectedRoles) ? !expectedRoles.includes(userRole) : expectedRoles !== userRole)) {
    return router.parseUrl('/login');
  }

  return true;
};
