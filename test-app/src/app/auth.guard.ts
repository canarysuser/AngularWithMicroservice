import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  if(sessionStorage.getItem("token") == null)
  {
    //redirect the user to the Login Page.
    inject(Router).navigate(['/login']);
    
      return false;
   } else;
    return true;
};
