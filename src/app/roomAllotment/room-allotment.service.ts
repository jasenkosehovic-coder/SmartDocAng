import { RoomAllotment } from './room-allotment.model';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
@Injectable()
export class RoomAllotmentService {
  private readonly API_URL = 'assets/data/rooms.json';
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
  getAllRooms(): void {
    this.httpClient.get<RoomAllotment[]>(this.API_URL).subscribe(
      data => {
        this.dataChange.next(data);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + ' ' + error.message);
      }
    );
  }
  // DEMO ONLY, you can find working methods below
  addRoom(room: RoomAllotment): void {
    this.dialogData = room;
  }
  updateRoom(room: RoomAllotment): void {
    this.dialogData = room;
  }
  deleteRoom(id: number): void {
    console.log(id);
  }
}
