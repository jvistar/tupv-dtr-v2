import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { DepartmentService } from 'src/app/core/services/department.service';
import { LogsService } from 'src/app/core/services/logs.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-new-department',
  templateUrl: './new-department.component.html',
  styleUrls: ['./new-department.component.scss']
})
export class NewDepartmentComponent implements OnInit {
  assets = environment.assets;

  depNameCtrl = new UntypedFormControl();
  depCodeCtrl = new UntypedFormControl();
  
  parentMgmtCtrl = new UntypedFormControl();
  filteredParentMgmt: Observable<any[]>;
  parentMgmt: any[];

  empCtrl = new UntypedFormControl();
  filteredEmployees: Observable<any[]>;
  employees: any[];

  frmNewDepartment: UntypedFormGroup;

  constructor(private logsSvc: LogsService,
              private departmentSvc: DepartmentService,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<NewDepartmentComponent>,
              private matSnackbar: MatSnackBar,
              private matDialog: MatDialog) { 

    this.frmNewDepartment = this.fb.group({
      dep_name: ['', Validators.required],
      dep_code: [''],
      dep_head: [''],
      top: [''],
    });
    
  }

  ngOnInit(): void {
    this.getEmployees();
    this.getDepartments();
  }

  get ctrl() { return this.frmNewDepartment.controls; }

  getEmployees() {
    this.logsSvc.getEmployees()
      .subscribe((response: any) => {
        this.employees = response;

        this.filteredEmployees = this.ctrl.dep_head.valueChanges
          .pipe(
          startWith(''),
          map(value => typeof value === 'string' ? value : value.empname),
          map(empname => empname ? this._filterEmployee(empname) : this.employees.slice())
        );
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  getDepartments() {
    this.departmentSvc.getDepartments()
    .subscribe((response: DepartmentInterface[]) => {
      this.parentMgmt = response;
      
      this.filteredParentMgmt = this.ctrl.top.valueChanges
        .pipe(
        startWith(''),
        map(value => typeof value === 'string' ? value : value.dep_name),
        map(dep_name => dep_name ? this._filterParentMgmt(dep_name) : this.parentMgmt.slice())
      );

    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  _filterEmployee(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.employees.filter(employee => employee.empname.toLowerCase().indexOf(filterValue) === 0);
  }

  displayEmployee(employee: any): string {
    return employee && employee.empname ? employee.empname : '';
  }

  _filterParentMgmt(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.parentMgmt.filter(mgmt => mgmt.dep_name.toLowerCase().indexOf(filterValue) === 0);
  }

  displayParentMgmt(mgmt: any): string {
    return mgmt && mgmt.dep_name ? mgmt.dep_name : '';
  }

  saveNewDepartment(event: number) {
    if (!this.frmNewDepartment.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = {
      dep_name: this.ctrl.dep_name.value,
      dep_code: this.ctrl.dep_code.value,
      dep_head: this.ctrl.dep_head.value ? this.ctrl.dep_head.value.idnum : null,
      parent_dep: this.ctrl.top.value ? this.ctrl.top.value.id : null
    };

    this.departmentSvc.saveNewDepartment(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          if (event === 0) {
            this.matSnackbar.open('New Department was successfully saved.', '', {
              duration: 3000
            });
            this.matDialogRef.close();
          } else {
            this.matSnackbar.open('New Department was successfully saved.', '', {
              duration: 3000
            });
            this.frmNewDepartment.reset();
            this.getDepartments();
            this.getEmployees();
          }
        }
      });
    
  }
}
