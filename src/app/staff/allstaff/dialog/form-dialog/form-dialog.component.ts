import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../../../shared/services/alert.service';
import { DepartmentService } from './../../../../departments/department.service';
import { Title } from './../../../../model/title.model';
import { Department } from './../../../../departments/department.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { StaffService } from '../../../staff.service';
import {
  FormControl,
  Validators,
  FormGroup,
  FormBuilder
} from '@angular/forms';
import { Staff } from '../../../staff.model';

@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  staffForm: FormGroup;
  staff: Staff;
  departments: Department[];
  titles: Title[];
  public edited: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public staffService: StaffService,
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private alert: AlertService
  ) {
    // Set the defaults
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.staff.name;
      this.staff = data.staff;
      this.edited = true;
      console.log(this.staff);
    } else {
      this.dialogTitle = 'New Staff';
      this.staff = new Staff({});
    }
    this.staffForm = this.createContactForm();
  }

  ngOnInit(): void {

    if (this.action === 'edit'){
    this.staffService.viewStaff(this.staff.id).subscribe((staff: Staff) => {
      this.staff = staff;
      this.staffForm.patchValue(this.staff);
    },
    (error: HttpErrorResponse) => {
        this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center');
    });
  }
    this.departmentService.getDepartments().subscribe((result: Department[]) => {
      this.departments = result;
    });
    this.departmentService.getTitles().subscribe((result: Title[]) => {
      this.titles = result;
    });
  }

  formControl = new FormControl('', [
    Validators.required,
    Validators.email,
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
      name: ['', [Validators.required, Validators.minLength(10)]],
      userName: ['', [Validators.required, Validators.minLength(4)]],
      gender: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      address: [''],
      departmentId: ['', [Validators.required]],
      titleId: ['', [Validators.required]],
      specialization: [''],
      email: ['', [Validators.required, Validators.email, Validators.minLength(5)]],
      admin: [false],
      active: [true],
      doctor: [false]
    });
  }
  submit() {

  }
  onNoClick(): void {
    this.dialogRef.close(false);
  }
  public confirm(): void {
    this.staff.id ? this.confirmUpdate() : this.confirmAdd();
  }
  public confirmAdd(): void {
    this.staffService.addStaff(this.staffForm.getRawValue()).subscribe(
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

    this.staffService.updateStaff(this.staffForm.getRawValue(), this.staff.id).subscribe(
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
