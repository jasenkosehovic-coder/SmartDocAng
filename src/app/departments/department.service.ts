import { DepartmentsModule } from './departments.module';
import { Observable } from 'rxjs';
import { environment } from './../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class DepartmentService {

  url: string;
  constructor(private http: HttpClient) {
    this.url = `${environment.API_URL}`;
   }

  getDepartments(): Observable<any> {
    return this.http.get(this.url + '/api/Departments/' + localStorage.getItem('companyId'));
  }

  getTitles(): Observable<any>{
    return this.http.get(this.url + '/api/Title');
  }

}
