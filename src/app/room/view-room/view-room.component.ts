import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertService } from 'src/app/shared/services/alert.service';
import { Room } from '../room.model';
import { RoomService } from '../room.service';

@Component({
  selector: 'app-view-room',
  templateUrl: './view-room.component.html',
  styleUrls: ['./view-room.component.sass']
})
export class ViewRoomComponent implements OnInit {

  roomProfile: Room;

  constructor(
    private route: ActivatedRoute,
    private roomService: RoomService,
    private alert: AlertService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(param => this.roomProfile = param['id']);
  }

}
