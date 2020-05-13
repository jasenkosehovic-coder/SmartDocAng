import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';


const routes: Routes = [
  {
    path: 'allAppointments',
    component: AllAppointmentsComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListOfAppointmentsRoutingModule { }
