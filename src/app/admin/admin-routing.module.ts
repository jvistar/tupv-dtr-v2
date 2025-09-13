import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { EmployeeComponent } from './organization/employee/employee.component';
import { DepartmentsComponent } from './organization/departments/departments.component';
import { DesignationsComponent } from './organization/designations/designations.component';
import { PositionsComponent } from './organization/positions/positions.component';
import { UsersComponent } from './settings/users/users.component';
import { DtrPrintingInchargeComponent } from './settings/dtr-printing-incharge/dtr-printing-incharge.component';
import { DailyTimeRecordComponent } from './daily-time-record/daily-time-record.component';


const adminRoutes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: 'daily-time-record',
        pathMatch: 'full'
      },
      {
        path: 'daily-time-record',
        title: 'Daily Time Record',
        component: DailyTimeRecordComponent
      },
      {
        path: 'organization/employees',
        title: 'Employees',
        component: EmployeeComponent
      },
      {
        path: 'organization/departments',
        title: 'Departments',
        component: DepartmentsComponent
      },
      {
        path: 'organization/designations',
        title: 'Designations',
        component: DesignationsComponent
      },
      {
        path: 'organization/ranks',
        title: 'Ranks',
        component: PositionsComponent
      },
      {
        path: 'settings/system-users',
        title: 'System Users',
        component: UsersComponent
      },
      {
        path: 'settings/dtr-printing-personnel',
        title: 'DTR Printing Personnel',
        component: DtrPrintingInchargeComponent
      },
    ]
  }
];
@NgModule({
  declarations: [],
  imports: [RouterModule.forChild(adminRoutes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
