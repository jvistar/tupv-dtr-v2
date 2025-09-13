import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin.component';

import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../core/material.module';

import { KeysPipe } from '../core/pipes/keys.pipe';

import { UsersComponent } from './settings/users/users.component';
import { DtrPrintingInchargeComponent } from './settings/dtr-printing-incharge/dtr-printing-incharge.component';
import { NewUserComponent } from './settings/users/new-user/new-user.component';

import { DepartmentsComponent } from './organization/departments/departments.component' //'./organization/departments/departments.component';
import { NewDepartmentComponent } from './organization/departments/new-department/new-department.component';
import { EditDepartmentComponent } from './organization/departments/edit-department/edit-department.component';

import { DesignationsComponent } from './organization/designations/designations.component';
import { NewDesignationComponent } from './organization/designations/new-designation/new-designation.component';
import { EditDesignationComponent } from './organization/designations/edit-designation/edit-designation.component';

import { EmployeeComponent } from './organization/employee/employee.component';
import { NewEmployeeComponent } from './organization/employee/new-employee/new-employee.component';
import { EditEmployeeComponent } from './organization/employee/edit-employee/edit-employee.component';

import { PositionsComponent } from './organization/positions/positions.component';
import { NewPositionComponent } from './organization/positions/new-position/new-position.component';
import { EditPositionComponent } from './organization/positions/edit-position/edit-position.component';

import { DailyTimeRecordComponent } from './daily-time-record/daily-time-record.component';
import { AdjustDtrComponent } from './daily-time-record/adjust-dtr/adjust-dtr.component';

import { PreviewDtrComponent } from './preview-dtr/preview-dtr.component';
import { PreviewIndividualDtrComponent } from './preview-individual-dtr/preview-individual-dtr.component';

import { AdminRoutingModule } from './admin-routing.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { NewDtrPrintingPersonnelComponent } from './settings/dtr-printing-incharge/new-dtr-printing-personnel/new-dtr-printing-personnel.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ImageCropperModule } from 'ngx-image-cropper';
import { SelectProfilePicComponent } from './organization/employee/select-profile-pic/select-profile-pic.component';

@NgModule({
  declarations: [
    AdminComponent,
    UsersComponent,
    DtrPrintingInchargeComponent,
    NewUserComponent,
    DepartmentsComponent,
    NewDepartmentComponent,
    EditDepartmentComponent,
    DesignationsComponent,
    NewDesignationComponent,
    EditDesignationComponent,
    EmployeeComponent,
    NewEmployeeComponent,
    EditEmployeeComponent,
    PositionsComponent,
    NewPositionComponent,
    EditPositionComponent,
    DailyTimeRecordComponent,
    AdjustDtrComponent,
    PreviewDtrComponent,
    PreviewIndividualDtrComponent,
    KeysPipe,
    NewDtrPrintingPersonnelComponent,
    SelectProfilePicComponent,
  ],
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    AdminRoutingModule,
    MaterialModule,
    FlexLayoutModule,
    ReactiveFormsModule,
    ImageCropperModule
  ]
})
export class AdminModule { }
