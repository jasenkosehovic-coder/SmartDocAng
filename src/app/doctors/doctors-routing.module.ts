import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AlldoctorsComponent } from './alldoctors/alldoctors.component';
import { AddDoctorComponent } from './add-doctor/add-doctor.component';
import { EditDoctorComponent } from './edit-doctor/edit-doctor.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { DashBoardGuardService } from '../core/dash-board.guard.service';
const routes: Routes = [
  {
    path: 'allDoctors',
    component: AlldoctorsComponent
  },
  {
    path: 'add-doctor',
    component: AddDoctorComponent, canActivate: [DashBoardGuardService]
  },
  {
    path: 'edit-doctor/:id',
    component: EditDoctorComponent, canActivate: [DashBoardGuardService]
  },
  {
    path: 'doctor-profile/:id',
    component: DoctorProfileComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DoctorsRoutingModule {}
