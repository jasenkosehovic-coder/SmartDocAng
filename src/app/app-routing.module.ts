import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { Page404Component } from './authentication/page404/page404.component';
import { Page500Component } from './authentication/page500/page500.component';
import { AuthGuard } from './core/auth.guard';
import { AppComponent } from './app.component';

const routes: Routes = [
  
  {
    path: 'authentication',
    loadChildren: () =>
      import('./authentication/authentication.module').then(
        m => m.AuthenticationModule
      )
  },
  {
    path: '',
    component: AppComponent,
    canActivate: [ AuthGuard ],
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'email',
        loadChildren: () => import('./email/email.module').then(m => m.EmailModule)
      },
      {
        path: 'appointment',
        loadChildren: () =>
          import('./appointment/appointment.module').then(m => m.AppointmentModule)
      },
      {
        path: 'doctors',
        loadChildren: () =>
          import('./doctors/doctors.module').then(m => m.DoctorsModule)
      },
      {
        path: 'staff',
        loadChildren: () => import('./staff/staff.module').then(m => m.StaffModule)
      },
      {
        path: 'patient',
        loadChildren: () =>
          import('./patient/patient.module').then(m => m.PatientModule)
      },
      {
        path: 'room',
        loadChildren: () => import('./room/room.module').then(m => m.RoomModule)
      },
      {
        path: 'roomAllotment',
        loadChildren: () => import('./roomAllotment/room-allotment.module').then(m => m.RoomAllotmentModule)
      },
      {
        path: 'payment',
        loadChildren: () =>
          import('./payment/payment.module').then(m => m.PaymentModule)
      },
      {
        path: 'departments',
        loadChildren: () =>
          import('./departments/departments.module').then(m => m.DepartmentsModule)
      },
      {
        path: 'documents',
        loadChildren: () =>
          import('./documents/documents.module').then(m => m.DocumentsModule)
      },
      {
        path: 'appointments',
        loadChildren: () =>
          import('./list-of-appointments/list-of-appointments.module').then(m => m.ListOfAppointmentsModule)
      },
      {
        path: 'reports',
        loadChildren: () =>
          import('./reports/reports.module').then(m => m.ReportsModule)
      },
      {
        path: 'orders',
        loadChildren: () =>
          import('./orders/orders.module').then(m => m.OrdersModule)
      },
      {
        path: 'medicines',
        loadChildren: () =>
          import('./medicines/medicines.module').then(m => m.MedicinesModule)
      },
      {
        path: 'workingTime',
        loadChildren: () =>
          import('./working-time/working-time.module').then(m => m.WorkingTimeModule)
      },
      {
        path: 'apps',
        loadChildren: () => import('./apps/apps.module').then(m => m.AppsModule)
      },
      {
        path: 'widget',
        loadChildren: () =>
          import('./widget/widget.module').then(m => m.WidgetModule)
      },
      {
        path: 'ui',
        loadChildren: () => import('./ui/ui.module').then(m => m.UiModule)
      },
      {
        path: 'forms',
        loadChildren: () => import('./forms/forms.module').then(m => m.FormModule)
      },
      {
        path: 'tables',
        loadChildren: () =>
          import('./tables/tables.module').then(m => m.TablesModule)
      },
      {
        path: 'media',
        loadChildren: () => import('./media/media.module').then(m => m.MediaModule)
      },
      {
        path: 'charts',
        loadChildren: () =>
          import('./charts/charts.module').then(m => m.ChartsModule)
      },
      {
        path: 'timeline',
        loadChildren: () =>
          import('./timeline/timeline.module').then(m => m.TimelineModule)
      },
      {
        path: 'icons',
        loadChildren: () => import('./icons/icons.module').then(m => m.IconsModule)
      },
      {
        path: 'extra-pages',
        loadChildren: () =>
          import('./extra-pages/extra-pages.module').then(m => m.ExtraPagesModule)
      },
      {
        path: 'maps',
        loadChildren: () => import('./maps/maps.module').then(m => m.MapsModule)
      },      
    ]
  },
  {
    path: '**',
    component: Page404Component
  },
  {
    path: '',
    component: Page500Component
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
