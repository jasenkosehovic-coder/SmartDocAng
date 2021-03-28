import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { RoomService } from '../../../room.service';
import {
  FormControl,
  Validators,
  FormGroup,
  FormBuilder
} from '@angular/forms';
import { Room } from '../../../room.model';
import { RoomType } from 'src/app/room/room-type.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  roomForm: FormGroup;
  room: Room;
  roomTypes: RoomType[];

  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public roomService: RoomService,
    private fb: FormBuilder,
    private alert: AlertService
  ) {
    // Set the defaults
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.room.type.typeBs + ': ' + data.room.roomNumber;
      this.room = data.room;
    } else {
      this.dialogTitle = 'New Room';
      this.room = new Room({});
    }
    this.roomForm = this.createContactForm();
  }

  ngOnInit(): void {

    this.roomService.getAllRoomTypes().subscribe((res:RoomType[])=>{
      this.roomTypes = res;
    });
  }

  formControl = new FormControl('', [
    Validators.required
    // Validators.email,
  ]);

  getErrorMessage() {
    return this.formControl.hasError('required')
      ? 'Required field'
      : this.formControl.hasError('email')
      ? 'Not a valid email'
      : '';
  }

  createContactForm(): FormGroup {
    return this.fb.group({
      description: [this.room.description],
      phone: [this.room.phone],
      roomNumber: [this.room.roomNumber],
      roomType: [this.room.roomType],
      floor: [this.room.floor],
      capacity: [this.room.capacity]
    });
  }
  submit() {
    // emppty stuff
  }
  onNoClick(): void {
    this.dialogRef.close(false);
  }
  public confirm(): void {
    this.room.id ? this.confirmUpdate() : this.confirmAdd();
  }
  public confirmAdd(): void {
    this.roomService.addRoom(this.roomForm.getRawValue()).subscribe(
      data => {
        this.dialogRef.close(true);
      },
      ((error: HttpErrorResponse) => {
        this.dialogRef.close(error.message);
        console.log(error.name + ' ' + error.message);        
      }
    ));
  }

  public confirmUpdate(): void {

    this.roomService.updateRoom(this.roomForm.getRawValue(), this.room.id).subscribe(
      data => {
        this.dialogRef.close(true);
      },
      ((error: HttpErrorResponse) => {
        this.dialogRef.close(error.message);
        console.log(error.name + ' ' + error.message);        
      }
    ));
  }
}
