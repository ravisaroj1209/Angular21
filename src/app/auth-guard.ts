// import { inject } from '@angular/core';
// import { CanActivateFn, Router } from '@angular/router';
// AuthServer

// export const authGuard: CanActivateFn = (route, state) => {
//   const auth = inject(Auth)
//   return true;
// };


import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  //const isLoggedIn=auth.checkSession();

  if (auth.checkSession()) {
    //console.log('Auth check:', isLoggedIn);
    return true;
  }
  router.navigate(['/login']);
  return false;
};