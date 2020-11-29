import { Title } from './../../../../model/title.model';
import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../../../shared/services/alert.service';
import { DepartmentService } from './../../../../departments/department.service';
import { Department } from './../../../../departments/department.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { DoctorsService } from '../../../doctors.service';
import {
  FormControl,
  Validators,
  FormGroup,
  FormBuilder
} from '@angular/forms';
import { Doctors } from '../../../doctors.model';

@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  doctorsForm: FormGroup;
  doctors: Doctors;
  departments: Department[];
  titles: Title[];
  public edited: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public docService: DoctorsService,
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private alert: AlertService
  ) {
    // Set the defaults
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.doctors.name;
      this.doctors = data.doctors;
      this.edited = true;
    } else {
      this.dialogTitle = 'New Doctors';
      this.doctors = new Doctors({});
    }
    this.doctorsForm = this.createContactForm();
  }

  ngOnInit(): void {

    if (this.action === 'edit'){
    this.docService.viewDoctor(this.doctors.id).subscribe((doc: Doctors) => {
      this.doctors = doc;
      this.doctorsForm.patchValue(this.doctors);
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
      email: ['', [Validators.required, Validators.email, Validators.minLength(5)]]
    });
  }
  
  onNoClick(): void {
    this.dialogRef.close(false);
  }

  OnSubmit() {
    this.doctors.id ? this.confirmUpdate() : this.confirmAdd();
  }

  onConfirm(){
    this.doctors.id ? this.confirmUpdate() : this.confirmAdd();
  }

  public confirmAdd(): void {
    this.docService.addDoctors(this.doctorsForm.getRawValue()).subscribe(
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

    this.docService.updateDoctor(this.doctorsForm.getRawValue(), this.doctors.id).subscribe(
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