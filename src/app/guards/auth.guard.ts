import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuth } from '../services/user-auth';

export const authGuard: CanActivateFn = (route, state) => {
  const userAuth = inject(UserAuth);
  const router = inject(Router);

  if (userAuth.getlogged()) {
    return true; 
  } else {
    router.navigate(['/login']);
    return false; 
  }
};
