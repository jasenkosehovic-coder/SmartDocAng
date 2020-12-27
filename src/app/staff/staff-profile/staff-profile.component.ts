import { HttpErrorResponse } from '@angular/common/http';
import { AlertService } from './../../shared/services/alert.service';
import { StaffService } from './../allstaff/staff.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Staff } from '../allstaff/staff.model';
@Component({
  selector: 'app-staff-profile',
  templateUrl: './staff-profile.component.html',
  styleUrls: ['./staff-profile.component.sass']
})
export class StaffProfileComponent implements OnInit {

  idStaff: number;
  staffProfile: Staff;

  constructor(
    private route: ActivatedRoute,
    private staffService: StaffService,
    private alert: AlertService
  ) {}

  ngOnInit(): void {

    this.route.params.subscribe(parm => this.idStaff = parm['id']);
    setTimeout(() => {
      this.staffService.viewStaff(this.idStaff).subscribe((staff: Staff) => 
      {
        this.staffProfile = staff;
      },
      (error: HttpErrorResponse) => {
        console.log(error.name + '-' + error.message);
        this.alert.showNotification('snackbar-danger',error.status + "\n" + error.statusText + "\n" + error.error,'top','center');
      }); 
    });  
  }

  loadURL(image: Blob): any{
    return "data:image/jpg;base64,"+image;
  }
}