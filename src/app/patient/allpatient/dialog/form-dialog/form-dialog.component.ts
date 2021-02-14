import { Subscription } from 'rxjs';
import { Countries } from './../../../../model/countries.model';
import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../../../shared/services/alert.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { PatientService } from '../../../patient.service';
import {
  FormControl,
  Validators,
  FormGroup,
  FormBuilder
} from '@angular/forms';
import { Patient } from '../../../patient.model';
@Component({
  selector: 'app-form-dialog',
  templateUrl: './form-dialog.component.html',
  styleUrls: ['./form-dialog.component.sass']
})
export class FormDialogComponent {
  action: string;
  dialogTitle: string;
  patientForm: FormGroup;
  patient: Patient;
  countries: Countries[];

  constructor(
    public dialogRef: MatDialogRef<FormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public patientService: PatientService,
    private fb: FormBuilder,
    private alert: AlertService
  ) {
    // Set the defaults
    this.action = data.action;
    if (this.action === 'edit') {
      this.dialogTitle = data.patient.name;
      this.patient = data.patient;
    } else {
      this.dialogTitle = 'New Patient';
      this.patient = new Patient({});
    }
    this.patientForm = this.createContactForm();
  }

  ngOnInit(): void {

    if (this.action === 'edit') {
      this.patientService.viewPatient(this.patient.id).subscribe((patient: Patient) => {
        this.patient = patient;
        this.patientForm.patchValue(this.patient);
      },
        (error: HttpErrorResponse) => {
          this.alert.showNotification('snackbar-danger', error.status + "\n" + error.statusText + "\n" + error.error, 'top', 'center');
        });
    }
    this.patientService.getCountries().subscribe((res:Countries[])=>{
      this.countries = res;
    });
  }

  formControl = new FormControl('', [
    Validators.required,
    Validators.email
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
      name: [this.patient.name],
      gender: [this.patient.gender],
      bloodGroup: [this.patient.bloodGroup],
      phone: [this.patient.phone],
      address: [this.patient.address],
      email: [this.patient.email],
      city: [this.patient.city],
      ssn: [this.patient.ssn],
      married: [this.patient.married],
      status: [this.patient.status],
      birthday: [this.patient.birthday],
      title: [this.patient.title],
      diagnoses: [this.patient.diagnoses],
      countryId: [this.patient.countryId]
    });
  }
  submit() {
    // emppty stuff
  }
  onNoClick(): void {
    this.dialogRef.close(false);
  }
  public confirm(): void {
    this.patient.id ? this.confirmUpdate() : this.confirmAdd();
  }
  public confirmAdd(): void {
    this.patientService.addPatient(this.patientForm.getRawValue()).subscribe(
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

    this.patientService.updatePatients(this.patientForm.getRawValue(), this.patient.id).subscribe(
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
