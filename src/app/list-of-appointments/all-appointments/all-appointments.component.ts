import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-all-appointments',
  templateUrl: './all-appointments.component.html',
  styleUrls: ['./all-appointments.component.sass']
})
export class AllAppointmentsComponent implements OnInit {

  //tabs = ['All', 'Cardiology', 'Dentistry', 'Laboratory', 'Pulmonology', 'Gynecology', 'Gastrology', 'Neurology', 
  //'Physical rehabilitation', 'Pediatrician'];
  department: string;

  constructor() { }

  ngOnInit(): void {
    this.department = "All";
  }

  changeTab(dep: string){
    console.log("changed");
    this.department = dep;
  }

}
