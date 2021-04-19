import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Room } from './room.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable()
export class RoomService {
  private readonly API_URL = `${environment.API_URL}`;
  dataChange: BehaviorSubject<Room[]> = new BehaviorSubject<Room[]>([]);
  // Temporarily stores data from dialogs
  dialogData: any;

  constructor(private httpClient: HttpClient) {}
  get data(): Room[] {
    return this.dataChange.value;
  }
  getDialogData() {
    return this.dialogData;
  }
  /** CRUD METHODS */
  getAllRooms(): void {
    this.httpClient.get<Room[]>(this.API_URL + '/api/Rooms/' + localStorage.getItem('companyId')).subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addRoom(room: Room) {
    this.dialogData = room;
    room.creatorId = Number(localStorage.getItem('userId'));
    room.modifierId = Number(localStorage.getItem('userId'));
    room.companyId = Number(localStorage.getItem('companyId'));
    return this.httpClient.post(this.API_URL + '/api/Rooms/createRoom', room);
  }
  updateRoom(room: Room, id: number) {
    room.modifierId = Number(localStorage.getItem('userId'));
    this.dialogData = room;
    return this.httpClient.put(this.API_URL + '/api/Rooms/updateRoom/' + id, room);
  }
  deleteRoom(id: number) {
    return this.httpClient.delete(this.API_URL + '/api/Rooms/delete/' + id);
  }

  getAllRoomTypes():Observable<any>{
    return this.httpClient.get(this.API_URL + '/api/RoomTypes');
  }
}
