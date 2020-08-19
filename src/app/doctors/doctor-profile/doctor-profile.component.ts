import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../shared/services/alert.service';
import { DoctorsService } from './../doctors.service';
import { ActivatedRoute } from '@angular/router';
import { Doctors } from './../doctors.model';
import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-doctor-profile',
  templateUrl: './doctor-profile.component.html',
  styleUrls: ['./doctor-profile.component.sass']
})
export class DoctorProfileComponent implements OnInit {
  idDoc: number;
  doctorProfile: Doctors;

  constructor(
    private route: ActivatedRoute,
    private docService: DoctorsService,
    private alert: AlertService,
  ) {}

  ngOnInit(): void {
    setTimeout(()=>{
      this.route.params.subscribe(parm => this.idDoc = parm['id']);
      console.log('ids: ' + this.idDoc);  
      this.docService.viewDoctor(this.idDoc).subscribe((doc: Doctors) => 
      {
        console.log('docc: ' + doc[0]);
        this.doctorProfile = doc[0];
        console.log('doc: ' + this.doctorProfile.name);
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + '-' + error.message);
        this.alert.showNotification(
          'snackbar-danger',
          error.name + '\n ' + error.message,
          'bottom',
          'center'
        );
      }
      );   
    });
  }
  loadURL(image: Blob): any{
    return "data:image/jpg;base64,"+image;
  }
  
}
