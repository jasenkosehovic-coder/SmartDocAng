import { catchError } from 'rxjs/operators';
import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    url: string;
    private jwtHelper = new JwtHelperService();
    constructor(
        private http: HttpClient
    ) {
        this.url = `${environment.API_URL}`;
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

    daLiJeAdmin(): boolean {
      if(localStorage.getItem('admin')=='true')
        return true;
      else
        return false;
    }

    daLiJeDoktor() {
      return localStorage.getItem('doktor');
    }

    setSession(res) {
      localStorage.setItem('currentUser', res.currentUser);
      localStorage.setItem('tokenExpiration', res.expiration);
      localStorage.setItem('imePrezime', res.imePrezime);
      localStorage.setItem('typeOfUser', res.typeOfUser);
      //localStorage.setItem('permissions', JSON.stringify(authResult.permissions));
      localStorage.setItem('admin', res.admin);
      localStorage.setItem('doktor', res.doktor);
      localStorage.setItem('id', res.id);
    }

    login(username: string, password: string) {
        var data = "username="+username+"&password="+password+"&grand_type=password";
        var reqHeader = new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Authorization': 'Basic ' + btoa(username + ":" +  password)
        });
        return this.http.post(this.url + '/api/login', data, {headers: reqHeader});
    }

    logout(id: string): Observable<any> {
      return this.http.put(this.url + '/api/login/logout/' + id, id);
    }

    clear(){
      console.log('cleared');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('jwt_token');
      localStorage.clear();
    }

    getCurrentUser(id: string): Observable<any> {
      return this.http.get<any>(this.url + '/api/login/GetCurrentUser/' + id);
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

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  intercept(request: HttpRequest<any>,
    next: HttpHandler): Observable<HttpEvent<any>> {

    const jwtToken = localStorage.getItem('jwt_token');

    if (jwtToken) {
      const cloned = request.clone({
        headers: request.headers.set('Authorization', 'Bearer ' + jwtToken)
      });

      return next.handle(cloned).pipe(catchError((error) => {
        if (error.status === 401) {
          this.authService.clear();
          this.router.navigate(['login']);
        }
        return throwError(error);
      })) as any;
    }
    else {
      return next.handle(request);
    }
  }
}