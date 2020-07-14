import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { mapTo, catchError } from 'rxjs/operators';
import { base64 } from 'ngx-custom-validators/src/app/base64/validator';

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

    setSession(res) {
      localStorage.setItem('currentUser', res.currentUser);
      localStorage.setItem('tokenExpiration', res.expiration);
      localStorage.setItem('imePrezime', res.imePrezime);
      localStorage.setItem('typeOfUser', res.typeOfUser);
      //localStorage.setItem('permissions', JSON.stringify(authResult.permissions));
      localStorage.setItem('admin', res.admin);
      localStorage.setItem('doktor', res.doktor);
    }

    login(username: string, password: string) {
        var data = "username="+username+"&password="+password+"&grand_type=password";
        var reqHeader = new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // 'Access-Control-Allow-Origin': '*',
        // 'Access-Control-Allow-Credentials': 'true',
        // 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Authorization': 'Basic ' + btoa(username + ":" +  password)
        });
        return this.http.post(this.url, data, {headers: reqHeader});
    }

    logout() {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('jwt_token');
      localStorage.clear();
      //return this.http.post<any>(this.url + '/logout', null);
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
}

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private jwtHelper = new JwtHelperService();

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  intercept(req: HttpRequest<any>,
    next: HttpHandler): Observable<HttpEvent<any>> {

    const jwtToken = localStorage.getItem('jwt_token');

    if (!this.jwtHelper.isTokenExpired(jwtToken)) {
      const cloned = req.clone({
        headers: req.headers.set('Authorization', 'Bearer ' + jwtToken)
      });

      return next.handle(cloned).subscribe((error) => {
        if (error.type === 401) {
          this.authService.logout();
          this.router.navigate(['/authentication/signin']);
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