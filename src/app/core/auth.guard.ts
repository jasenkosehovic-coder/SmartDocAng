import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService, 
    private router: Router
  ) {}

  canActivate(): boolean {
    if(this.authService.isAuthenticated() && this.authService.isLoggedIn)
      return true;

    console.log("niste logovani");
    this.router.navigate(['/authentication/signin']);
    return false;
  }
}
