import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { WorkingTimeComponent } from './working-time/working-time.component';


const routes: Routes = [
  {
    path: 'allWorkingTime',
    component: WorkingTimeComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkingTimeRoutingModule { }
