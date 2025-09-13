import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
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
  selector: 'app-edit-department',
  templateUrl: './edit-department.component.html',
  styleUrls: ['./edit-department.component.scss']
})
export class EditDepartmentComponent implements OnInit, AfterViewInit, AfterViewChecked {
  assets = environment.assets;

  depNameCtrl = new UntypedFormControl();
  depCodeCtrl = new UntypedFormControl();
  
  parentMgmtCtrl = new UntypedFormControl();
  filteredParentMgmt: Observable<any[]>;
  parentMgmt: any[];

  empCtrl = new UntypedFormControl();
  filteredEmployees: Observable<any[]>;
  employees: any[];

  frmEditDepartment: UntypedFormGroup;

  constructor(private logsSvc: LogsService,
              private departmentSvc: DepartmentService,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<EditDepartmentComponent>,
              private matSnackbar: MatSnackBar,
              private matDialog: MatDialog,
              @Inject(MAT_DIALOG_DATA) public data: DepartmentInterface,
              private readonly changeDetectorRef: ChangeDetectorRef) { 
              
      this.frmEditDepartment = this.fb.group({
        id: [''],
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

  ngAfterViewInit(): void {
    this.frmEditDepartment.patchValue({
      id: this.data.id,
      dep_name: this.data.dep_name,
      dep_code: this.data.dep_code,
      top: this.data.top,
      dep_head: this.data.dep_head,
    });
  }

  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
  }

  get ctrl() { return this.frmEditDepartment.controls; }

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

  updateDepartment() {
    if (!this.frmEditDepartment.valid) {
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
      id: this.frmEditDepartment.value.id,
      dep_name: this.frmEditDepartment.value.dep_name,
      dep_code: this.frmEditDepartment.value.dep_code,
      dep_head: this.frmEditDepartment.value ? this.frmEditDepartment.get('dep_head').value.idnum : 'N/A',
      parent_dep: this.frmEditDepartment.value ? this.frmEditDepartment.get('top').value.id : 0
    };

    this.departmentSvc.updateDepartment(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
            this.matSnackbar.open('Department details was successfully modified.', '', {
              duration: 3000
            });
            this.matDialogRef.close();
            this.getDepartments();
        }
      });
  }
}
