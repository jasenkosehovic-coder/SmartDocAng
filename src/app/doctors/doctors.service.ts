import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Doctors } from './doctors.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { number } from 'ngx-custom-validators/src/app/number/validator';
@Injectable()
export class DoctorsService {
  private readonly API_URL = `${environment.API_URL}`;
  dataChange: BehaviorSubject<Doctors[]> = new BehaviorSubject<Doctors[]>([]);
  // Temporarily stores data from dialogs
  dialogData: any;
  constructor(private httpClient: HttpClient) {}
  
  get data(): Doctors[] {
    return this.dataChange.value;
  }
  getDialogData() {
    return this.dialogData;
  }
  /** CRUD METHODS */
  getAllDoctorss(): void {
    this.httpClient.get<Doctors[]>(this.API_URL + '/api/korisnicis/GetDoctors').subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addDoctors(doctors: Doctors) {
    doctors.kreatorID = Number(localStorage.getItem('id'));
    doctors.modifikatorID = Number(localStorage.getItem('id'));
    return this.httpClient.post(this.API_URL + '/api/korisnicis/createDoctor', doctors);
  }

  updateDoctors(doctors: Doctors) {
    return this.httpClient.put(this.API_URL + '/api/korisnicis/update', doctors).subscribe(
      data => {
        this.dialogData = data;
      },
      ((error: HttpErrorResponse) => console.log(error.name + ' ' + error.message)
    ));   
  }
  deleteDoctors(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/korisnicis/delete/' + id).subscribe(
      data => {
        this.dialogData = data;
        console.log(data);
      },
      ((error: HttpErrorResponse) => console.log(error.name + ' ' + error.message)
    ));    
  }
  viewDoctor(id: number): Observable<Doctors> {
    console.log(id);
    return this.httpClient.get<Doctors>(this.API_URL + '/api/korisnicis/GetDoctorFull/' + id);
  }
}
