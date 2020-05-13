import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WorkingTimeRoutingModule } from './working-time-routing.module';
import { WorkingTimeComponent } from './working-time/working-time.component';


@NgModule({
  declarations: [WorkingTimeComponent],
  imports: [
    CommonModule,
    WorkingTimeRoutingModule
  ]
})
export class WorkingTimeModule { }
