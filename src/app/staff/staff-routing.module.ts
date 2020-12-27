import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllstaffComponent } from './allstaff/allstaff.component';
import { AddStaffComponent } from './add-staff/add-staff.component';
import { EditStaffComponent } from './edit-staff/edit-staff.component';
import { StaffProfileComponent } from './staff-profile/staff-profile.component';
const routes: Routes = [
  {
    path: 'all-staff',
    component: AllstaffComponent
  },
  {
    path: 'add-staff',
    component: AddStaffComponent
  },
  {
    path: 'edit-staff/:id',
    component: EditStaffComponent
  },
  {
    path: 'staff-profile/:id',
    component: StaffProfileComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StaffRoutingModule {}
