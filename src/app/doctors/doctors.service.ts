import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Doctors } from './doctors.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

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
    this.httpClient.get<Doctors[]>(this.API_URL + '/api/Users/GetDoctors/' + localStorage.getItem('companyId')).subscribe(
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
    doctors.creatorId = Number(localStorage.getItem('userId'));
    doctors.modifierId = Number(localStorage.getItem('userId'));
    doctors.companyId = Number(localStorage.getItem('companyId'));
    this.dialogData = doctors;
    return this.httpClient.post(this.API_URL + '/api/Users/createDoctor', doctors);
  }

  updateDoctors(doctors: Doctors) {
    doctors.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = doctors;
    return this.httpClient.put(this.API_URL + '/api/Users/updateFullDoc', doctors);
  }
  updateDoctor(doctors: Doctors, id: number) {
    doctors.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = doctors;
    return this.httpClient.put(this.API_URL + '/api/Users/updateDoc/' + id, doctors);
  }

  deleteDoctors(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/Users/delete/' + id);
  }
  viewDoctor(id: number): Observable<Doctors> {
    return this.httpClient.get<Doctors>(this.API_URL + '/api/Users/GetDoctorFull/' + id);
  }
}
