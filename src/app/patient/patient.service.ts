import { Countries } from './../model/countries.model';
import { environment } from './../../environments/environment';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Patient } from './patient.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
@Injectable()
export class PatientService {
  private readonly API_URL = `${environment.API_URL}`;
  dataChange: BehaviorSubject<Patient[]> = new BehaviorSubject<Patient[]>([]);
  // Temporarily stores data from dialogs
  dialogData: any;
  constructor(private httpClient: HttpClient) {}
  get data(): Patient[] {
    return this.dataChange.value;
  }
  getDialogData() {
    return this.dialogData;
  }
  /** CRUD METHODS */
  getAllPatients(): void {
    this.httpClient.get<Patient[]>(this.API_URL + '/api/Patients/GetPatients/' + localStorage.getItem('companyId')).subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addPatient(patient: Patient) {
    this.dialogData = patient;
    patient.creatorId = Number(localStorage.getItem('userId'));
    patient.modifierId = Number(localStorage.getItem('userId'));
    patient.companyId = Number(localStorage.getItem('companyId'));
    return this.httpClient.post(this.API_URL + '/api/Patients/createPatient', patient);
  }
  deletePatient(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/Patients/delete/' + id);
  }
  viewPatient(id: number):Observable<Patient>{
    return this.httpClient.get<Patient>(this.API_URL + '/api/Patients/GetPatientFull/' + id);
  }
  updatePatients(patient: Patient, id: number) {
    patient.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = patient;
    return this.httpClient.put(this.API_URL + '/api/Patients/updateFullPatient/' + id, patient);
  }
  getCountries():Observable<any> {
    return this.httpClient.get(this.API_URL + '/api/Countries');
  }
}
