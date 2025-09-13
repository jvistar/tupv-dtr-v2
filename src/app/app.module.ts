import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { AdminModule } from './admin/admin.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './core/material.module';
import { FlexLayoutModule} from '@angular/flex-layout';

import { NavigationGuard } from './core/guards/navigation.guard';

import { ScannedLogsComponent } from './scanned-logs/scanned-logs.component';
import { MsgDialogComponent } from './core/msg-dialog/msg-dialog.component';
import { TracerComponent } from './tracer/tracer.component';
import { LoadingComponent } from './core/loading/loading.component';

import { DatePipe } from '@angular/common';

import { ConfirmDialogComponent } from './core/confirm-dialog/confirm-dialog.component';

import { PageNotFoundComponent } from './core/page-not-found/page-not-found.component';
import { CustomHttpInterceptor } from './core/http-interceptor/custom-http.interceptor';

import { LoginComponent } from './login/login.component';
import { NavigationComponent } from './login/navigation/navigation.component';
import { LogoutComponent } from './employee-daily-logs/logout/logout.component';
import { EmployeeDailyLogsComponent } from './employee-daily-logs/employee-daily-logs.component';

@NgModule({
    declarations: [
        AppComponent,
        ScannedLogsComponent,
        MsgDialogComponent,
        TracerComponent,
        LoadingComponent,
        ConfirmDialogComponent,
        PageNotFoundComponent,
        LoginComponent,
        NavigationComponent,
        LogoutComponent,
        EmployeeDailyLogsComponent,
    ],
    imports: [
        BrowserModule,
        HttpClientModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        FlexLayoutModule,
        MaterialModule,
        ReactiveFormsModule,
        AdminModule
    ],
    providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: CustomHttpInterceptor,
            multi: true
        },
        DatePipe,
        NavigationGuard
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
