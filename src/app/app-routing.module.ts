import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NavigationGuard } from './core/guards/navigation.guard';
import { PageNotFoundComponent } from './core/page-not-found/page-not-found.component';
import { EmployeeDailyLogsComponent } from './employee-daily-logs/employee-daily-logs.component';
import { LoginComponent } from './login/login.component';
import { ScannedLogsComponent } from './scanned-logs/scanned-logs.component';
const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path: 'login',
    title: 'Login',
    component: LoginComponent
  },
  {
    path: 'daily-time-record',
    title: 'Daily Time Record',
    component: EmployeeDailyLogsComponent
  },
  { path: 'admin', loadChildren: () => import('./admin/admin-routing.module').then(m => m.AdminRoutingModule) },
  {
    path: '404',
    pathMatch: 'full',
    component: PageNotFoundComponent
  },
  {
    path: '**',
    redirectTo: '/404'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
