import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertService } from 'src/app/shared/services/alert.service';
import { Patient } from '../patient.model';
import { PatientService } from '../patient.service';

@Component({
  selector: 'app-patient-profile',
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.sass']
})
export class PatientProfileComponent implements OnInit {

  idPatient: number;
  patientProfile: Patient;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private alert: AlertService
  ) {}
  
  ngOnInit(): void {

    this.route.params.subscribe(parm => this.idPatient = parm['id']);
    this.patientService.viewPatient(this.idPatient).subscribe((patient: Patient) => 
    {
      this.patientProfile = patient;
    },
    (error: HttpErrorResponse) => {
      console.log(error.name + '-' + error.message);
      this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center');
    }); 
  }
}
