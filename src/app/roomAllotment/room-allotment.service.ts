import { RoomAllotment } from './room-allotment.model';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Room } from '../room/room.model';
@Injectable()
export class RoomAllotmentService {
  private readonly API_URL = `${environment.API_URL}`;
  dataChange: BehaviorSubject<RoomAllotment[]> = new BehaviorSubject<RoomAllotment[]>([]);
  // Temporarily stores data from dialogs
  dialogData: any;

  constructor(private httpClient: HttpClient) {}
  get data(): RoomAllotment[] {
    return this.dataChange.value;
  }
  getDialogData() {
    return this.dialogData;
  }
  /** CRUD METHODS */
  getAllRoomAllotment(): void {
    this.httpClient.get<RoomAllotment[]>(this.API_URL + '/api/RoomAllotments/' + 
    localStorage.getItem('companyId')).subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addRoomAllotment(room: RoomAllotment) {
    this.dialogData = room;
    room.creatorId = Number(localStorage.getItem('userId'));
    room.modifierId = Number(localStorage.getItem('userId'));
    room.companyId = Number(localStorage.getItem('companyId'));
    return this.httpClient.post(this.API_URL + '/api/RoomAllotments/createRoomAllotment', room);
  }
  updateRoomAllotment(room: RoomAllotment, id: number) {
    room.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = room;
    return this.httpClient.put(this.API_URL + '/api/RoomAllotments/updateRoomAllotment/' + id, room);
  }
  deleteRoomAllotment(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/RoomAllotments/delete/' + id);
  }
  getAllRoomTypes():Observable<any>{
    return this.httpClient.get(this.API_URL + '/api/RoomTypes');
  }
  getAllRooms():Observable<any>{
    return this.httpClient.get(this.API_URL + '/api/Rooms/' + localStorage.getItem('companyId'));
  }
  getAllPatients():Observable<any>{
    return this.httpClient.get(this.API_URL + '/api/Patients/GetPatients/' + localStorage.getItem('companyId'));
  }
}