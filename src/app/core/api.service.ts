import { HttpClient, HttpHeaders, HttpResponse, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, catchError, filter } from 'rxjs/operators';

export enum RequestMethod {
  Get = 'GET',
  Head = 'HEAD',
  Post = 'POST',
  Put = 'PUT',
  Delete = 'DELETE',
  Options = 'OPTIONS',
  Patch = 'PATCH'
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  predmetiObservable: Observable<any>;

  headers = new HttpHeaders({
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    //'No-Auth': 'True'
  });

  constructor(private http: HttpClient) { }

  get(path: string, body: any, headers: HttpHeaders): Observable<any> {
    return this.request(path, body, RequestMethod.Get, headers);
  }

  post(path: string, body: any): Observable<any> {
    return this.request(path, body, RequestMethod.Post, this.headers);
  }

  put(path: string, body: any): Observable<any> {
    return this.request(path, body, RequestMethod.Put, this.headers);
  }

  delete(path: string, body: any): Observable<any> {
    return this.request(path, body, RequestMethod.Delete, this.headers);
  }

  private request(path: string, body: any, method?: any, custemHeaders?: HttpHeaders): Observable<any> {
    const req = new HttpRequest(method, path, body, {
      headers: custemHeaders || this.headers,
      withCredentials: true
    });

    return this.http.request(req).pipe(filter(response => response instanceof HttpResponse),
      map((response: HttpResponse<any>) => response.body),
      catchError(error => this.checkError(error)));

  }

  // Display error if logged in, otherwise redirect to IDP
  private checkError(error: any): any {
    if (error && error.status === 401) {
      // this.redirectIfUnauth(error);
    } else {
      // this.displayError(error);
    }
    throw error;
  }

}
