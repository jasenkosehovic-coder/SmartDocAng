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
      this.dialogTitle = data.doctors.imePrezime;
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
      this.doctors = doc[0];
      this.doctorsForm.patchValue(this.doctors);
    },
    (error: HttpErrorResponse) => {
        this.alert.showNotification(
          'snackbar-danger',
          error.name + '\n ' + error.message,
          'bottom',
          'center'
        );
    });
  }
    this.departmentService.getDepartments().subscribe((result: Department[]) => {
      this.departments = result;
    });
  }

  formControl = new FormControl('', [
    Validators.required,
    Validators.email,
  ]);
  
  getErrorMessage() {
    return this.formControl.hasError('required')
      ? 'Required field'
      : this.formControl.hasError('mail')
      ? 'Not a valid email'
      : '';
  }
 
  createContactForm(): FormGroup {
    return this.fb.group({
      imePrezime: ['', [Validators.required, Validators.minLength(10)]],
      korisnickoIme: ['', [Validators.required, Validators.minLength(5)]],
      pol: ['', [Validators.required]],
      telefon: ['', [Validators.required]],
      lozinka: ['', [Validators.required, Validators.minLength(6)]],
      adresa: [''],
      odjel: ['', [Validators.required]],
      specijalizacija: [''],
      mail: ['', [Validators.required, Validators.email, Validators.minLength(5)]]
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