import { AllroomAllotmentComponent } from './allroom-allotment/allroom-allotment.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
const routes: Routes = [
  {
    path: 'all-roomAllotment',
    component: AllroomAllotmentComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomAllotmentRoutingModule { }
