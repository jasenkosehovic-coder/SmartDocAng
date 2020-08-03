import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartmentsComponent } from './departments/departments.component';
import { ViewDepartmentComponent } from './view-department/view-department.component';
import { DepartmentsRoutingModule } from './departments-routing.module';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { MorrisJsModule } from 'angular-morris-js';
import { NgxEchartsModule } from 'ngx-echarts';
import { ChartsModule as chartjsModule } from 'ng2-charts';
import { DepartmentService } from './department.service';

@NgModule({
  declarations: [
    DepartmentsComponent,
    ViewDepartmentComponent
  ],
  imports: [
    CommonModule,
    DepartmentsRoutingModule,
    chartjsModule,
    NgxEchartsModule,
    MorrisJsModule,
    PerfectScrollbarModule,
    MatIconModule,
    MatButtonModule
  ],
  providers:[
    DepartmentService
  ]
})
export class DepartmentsModule { }
