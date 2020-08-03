import { Department } from './../department.model';
import { ApiService } from './../../core/api.service';
import { DepartmentsModule } from './../departments.module';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentService } from '../department.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.sass']
})
export class DepartmentsComponent implements OnInit {

  departments: Department[];

  constructor(
    private router: Router, 
    private departService: DepartmentService,
    private apiService: ApiService,
    private sanitizer : DomSanitizer) { }

  ngOnInit(): void {
    this.departService.getDepartments().subscribe((result: Department[]) => {
      this.departments = result;
    });
    //this.apiService.get(`${environment.API_URL}/api/Odjelis`,null,null).subscribe((result: DepartmentsModule[]) => this.departments = result);
  }

  fullView(){
    this.router.navigate(['/departments/viewDepartments']);
  }

  loadURL(image: Blob): any{
    return "data:image/jpg;base64,"+image;
  }
}