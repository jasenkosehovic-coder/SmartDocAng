import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListOfAppointmentsRoutingModule } from './list-of-appointments-routing.module';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';
import { MatTabsModule } from '@angular/material/tabs';


@NgModule({
  declarations: [AllAppointmentsComponent],
  imports: [
    CommonModule,
    ListOfAppointmentsRoutingModule,
    MatTabsModule,
  ]
})
export class ListOfAppointmentsModule { }
