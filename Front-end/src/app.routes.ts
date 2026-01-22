import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RadiologistDashboardComponent } from './components/radiologist-dashboard/radiologist-dashboard.component';
import { DoctorDashboardComponent } from './components/doctor-dashboard/doctor-dashboard.component';
import { ScanDetailComponent } from './components/scan-detail/scan-detail.component';
import { authGuard } from './guards/auth.guard';

export const APP_ROUTES: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: 'radiologist', 
    component: RadiologistDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Radiologist' }
  },
  { 
    path: 'doctor', 
    component: DoctorDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Doctor' }
  },
  { 
    path: 'scan/:id', 
    component: ScanDetailComponent,
    canActivate: [authGuard],
    data: { role: ['Radiologist', 'Doctor'] }
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
