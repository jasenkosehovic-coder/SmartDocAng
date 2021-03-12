import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllroomComponent } from './allroom/allroom.component';
import { ViewRoomComponent } from './view-room/view-room.component';
const routes: Routes = [
  {
    path: 'all-rooms',
    component: AllroomComponent
  },
  {
    path: 'view-Room/:room',
    component: ViewRoomComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule {}
