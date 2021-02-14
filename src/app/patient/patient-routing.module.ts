import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllpatientComponent } from './allpatient/allpatient.component';
import { PatientProfileComponent } from './patient-profile/patient-profile.component';
const routes: Routes = [
  {
    path: 'all-patient',
    component: AllpatientComponent
  },
  {
    path: 'patient-profile/:id',
    component: PatientProfileComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PatientRoutingModule {}
