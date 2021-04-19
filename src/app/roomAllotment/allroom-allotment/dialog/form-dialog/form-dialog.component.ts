import { RoomAllotment } from './../../../room-allotment.model';
import { RoomAllotmentService } from './../../../room-allotment.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import {
  FormControl,
  Validators,
  FormGroup,
  FormBuilder
} from '@angular/forms';
import { RoomType } from 'src/app/room/room-type.model';
import { Room } from 'src/app/room/room.model';
import { Patient } from 'src/app/patient/patient.model';
@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  roomForm: FormGroup;
  room: RoomAllotment;
  roomTypes: RoomType[];
  patients: Patient[];
  rooms: Room[];

  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public roomService: RoomAllotmentService,
    private fb: FormBuilder
  ) {
    // Set the defaults
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.room.patient.name;
      this.room = data.room;
    } else {
      this.dialogTitle = 'New Room';
      this.room = new RoomAllotment({});
    }
    this.roomForm = this.createContactForm();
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
      pName: [this.room.patient.name],
      rType: [this.room.room.type.typeBs],
      admitDate: [this.room.admitDate],
      dischargeDate: [this.room.dischargeDate],
      rNo: [this.room.room.roomNumber],
      sex: [this.room.patient.gender]
    });
  }
  ngOnInit(): void {

    this.roomService.getAllRoomTypes().subscribe((res:RoomType[])=>{
      this.roomTypes = res;
    });
    this.roomService.getAllRooms().subscribe((res:Room[])=>{
      this.rooms = res;
    });
    this.roomService.getAllPatients().subscribe((res:Patient[])=>{
      this.patients = res;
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
    this.roomService.addRoomAllotment(this.roomForm.getRawValue());
  }
  public confirmUpdate(): void {

  }

}
