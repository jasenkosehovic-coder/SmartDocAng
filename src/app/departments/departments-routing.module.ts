import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DepartmentsComponent } from './departments/departments.component';
import { ViewDepartmentComponent } from './view-department/view-department.component';


const routes: Routes = [
  {
    path: 'allDepartments',
    component: DepartmentsComponent
  },
  {
    path: 'viewDepartments',
    component: ViewDepartmentComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DepartmentsRoutingModule { }
