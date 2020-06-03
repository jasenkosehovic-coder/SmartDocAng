import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Token } from '@angular/compiler/src/ml_parser/lexer';
import { mapTo, catchError } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    url: string;
    private jwtHelper = new JwtHelperService();
    constructor(
        private http: HttpClient
    ) {
        this.url = `${environment.API_URL}login`;
    }

    isAuthenticated(): boolean {
        const token = localStorage.getItem('jwt_token');
        if (token == null) {
            return false;
        }
        if (this.jwtHelper.isTokenExpired(token)) {
            return false;
        }
        return true;
    }

    login(username: string, password: string) {
        return this.http.post(this.url, { username, password });
    }

    logout() {
        localStorage.clear();
        return this.http.post<any>(this.url + '/logout', {
          'refreshToken': this.getRefreshToken()
        }).pipe(top(()=> {
          localStorage.removeItem('jwt_token');
        }),mapTo(true),
        catchError(error => {
          alert(error.error);
          return of(false);          
        }));
    }

    get isLoggedIn(): boolean {
        return !!localStorage.getItem('currentUser');
        //!! - dupla negacija provjerava postojanost sadržaja, a ne njegov value
    }

    getToken(): string {
        return localStorage.getItem('jwt_token');
    }

    setToken(token: any): void {
        localStorage.setItem('jwt_token', token);
    }

    getTokenExpirationDate(token: string): Date {
        const decoded = this.jwtHelper.decodeToken(token);

        if (decoded.exp === undefined) return null;

        const date = new Date(0);
        date.setUTCSeconds(decoded.exp);
        return date;
    }

    isTokenExpired(token?: string): boolean {
        if (!token) token = this.getToken();
        if (!token) return true;

        const date = this.getTokenExpirationDate(token);
        if (date === undefined) return false;
        return !(date.valueOf() > new Date().valueOf());
    }

    decodeToken(token?: string): any {
        return this.jwtHelper.decodeToken(token);
    }

    getRefreshToken(){
      // return this.http.post<any>(this.url + '/refresh', {
      //   'refreshToken':this.refreshToken()
      // }).pipe(top((tokens: Token)=>{
      //   this.storeJwtToken(tokens.jwt);
      // }));
    }
}

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  intercept(req: HttpRequest<any>,
    next: HttpHandler): Observable<HttpEvent<any>> {

    const jwtToken = localStorage.getItem('jwt_token');

    if (jwtToken) {
      const cloned = req.clone({
        headers: req.headers.set('Authorization', 'Bearer ' + jwtToken)
      });

      return next.handle(cloned).subscribe((error) => {
        if (error.type === 401) {
          this.authService.logout();
          this.router.navigate(['']);
          return Observable.throw(error);

        }
        return Observable.throw(error);
      }) as any;
    }
    else {
      return next.handle(req);
    }
  }
}
