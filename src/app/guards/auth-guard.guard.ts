import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.token) {
    router.navigate(['/login']);
    return false;
  }

  if (route.data?.['admin'] && !auth.isAdmin()) {
    router.navigate(['/sale']);   // default page for non-admin
    return false;
  }

  return true;
};
