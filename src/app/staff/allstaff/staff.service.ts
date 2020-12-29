import { environment } from './../../../environments/environment';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Staff } from './staff.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
@Injectable()
export class StaffService {
  private readonly API_URL = `${environment.API_URL}`;
  dataChange: BehaviorSubject<Staff[]> = new BehaviorSubject<Staff[]>([]);
  // Temporarily stores data from dialogs
  dialogData: any;
  constructor(private httpClient: HttpClient) {}
  get data(): Staff[] {
    return this.dataChange.value;
  }
  getDialogData() {
    return this.dialogData;
  }
  /** CRUD METHODS */
  getAllStaffs(): void {
    this.httpClient.get<Staff[]>(this.API_URL + '/api/Users/GetStaff/' + localStorage.getItem('companyId')).subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addStaff(staff: Staff) {
    staff.creatorId = Number(localStorage.getItem('userId'));
    staff.modifierId = Number(localStorage.getItem('userId'));
    staff.companyId = Number(localStorage.getItem('companyId'));
    this.dialogData = staff;
    return this.httpClient.post(this.API_URL + '/api/Users/createStaff', staff);
  }
  updateStaffs(staff: Staff) {
    staff.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = staff;
    return this.httpClient.put(this.API_URL + '/api/Users/updateFullStaff', staff);
  }
  updateStaff(staff: Staff, id: number) {
    staff.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = staff;
    return this.httpClient.put(this.API_URL + '/api/Users/updateStaff/' + id, staff);
  }
  deleteStaff(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/Users/delete/' + id);
  }
  viewStaff(id: number): Observable<Staff> {
    return this.httpClient.get<Staff>(this.API_URL + '/api/Users/GetStaffFull/' + id);
  }
}
