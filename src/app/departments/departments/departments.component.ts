import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.sass']
})
export class DepartmentsComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  fullView(){
    this.router.navigate(['/departments/viewDepartments']);
  }
}
