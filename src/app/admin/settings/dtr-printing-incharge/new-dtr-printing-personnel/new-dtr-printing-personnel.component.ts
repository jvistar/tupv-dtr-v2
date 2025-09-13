import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { EmployeeInterface } from 'src/app/core/interfaces/employee-interface';
import { EmployeeService } from 'src/app/core/services/employee.service';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material/chips';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { DepartmentService } from 'src/app/core/services/department.service';
import { DtrPrintingService } from 'src/app/core/services/dtr-printing.service';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';

interface PersonnelInterface {
  personnel_ids: string;
  name: string;
}

interface DeptInterface {
  departments_ids: string;
  dep_name: string;
}

@Component({
  selector: 'app-new-dtr-printing-personnel',
  templateUrl: './new-dtr-printing-personnel.component.html',
  styleUrls: ['./new-dtr-printing-personnel.component.scss']
})
export class NewDtrPrintingPersonnelComponent implements OnInit {
  separatorKeysCodes: number[] = [ENTER, COMMA];
  frmPrintingPersonnel: FormGroup;

  filteredEmployees: Observable<any[]>;
  employees: Array<EmployeeInterface> = [] = [];
  personnel: PersonnelInterface[] = [];
  @ViewChild('empInput') empInput: ElementRef<HTMLInputElement>;

  filteredDepartments: Observable<any[]>;
  departments: Array<DepartmentInterface> = [] = [];
  deps: DeptInterface[] = [];
  @ViewChild('depInput') depInput: ElementRef<HTMLInputElement>;
  
  
  constructor(private fb: FormBuilder, 
    private departmentSvc: DepartmentService,
    private dtrPrintingSvc: DtrPrintingService,
    private matSnackBar: MatSnackBar,
    private matDialogRef: MatDialogRef<NewDtrPrintingPersonnelComponent>,
    private employeeSvc: EmployeeService) { }

  ngOnInit(): void {
    this.initForm();
    this.getEmployees();
    this.getDepartments();
  }

  initForm() {
    this.frmPrintingPersonnel = this.fb.group({
      personnel: [null , [Validators.required]],
      department: [null , [Validators.required]],
    });
  }

  getEmployees() {
    this.employeeSvc.getEmployees()
      .subscribe((response: Array<any>) => {
        this.employees = response;

        this.filteredEmployees = this.ctrl.personnel.valueChanges
          .pipe(
          startWith(''),
          map(value => typeof value === 'string' ? value : value.name),
          map(empname => empname ? this._filterEmployees(empname) : this.employees.slice())
        );

      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  getDepartments() {
    this.departmentSvc.getDepartments()
    .subscribe((response: DepartmentInterface[]) => {
      this.departments = response;

      this.filteredDepartments = this.ctrl.department.valueChanges
        .pipe(
        startWith(''),
        map(value => typeof value === 'string' ? value : value.dep_name),
        map(dep_name => dep_name ? this._filterDepartments(dep_name) : this.departments.slice())
      );

    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  get ctrl() { return this.frmPrintingPersonnel.controls; }

  _filterEmployees(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.employees.filter(emp => emp.lname.toLowerCase().indexOf(filterValue) === 0 || emp.fname.toLowerCase().indexOf(filterValue) === 0);
  }

  displayEmployee(emp: EmployeeInterface): string {
    return emp && (emp.lname || emp.fname)  ? (emp.lname.concat(', ', emp.fname, ' ', (emp.mname ? (emp.mname.charAt(0).concat('.')) : ''))) : '';
  }

  _filterDepartments(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.departments.filter(dept => dept.dep_name.toLowerCase().indexOf(filterValue) === 0 || dept.dep_code.toLowerCase().indexOf(filterValue) === 0);
  }

  displayDepartment(dept: DepartmentInterface): string {
    return dept && dept.dep_name ? dept.dep_name : '';
  }

  selectedEmployee(event: MatAutocompleteSelectedEvent): void {
    const value = event.option.value;
    const selValue =  {
      personnel_ids: value.idnum,
      name: event.option.viewValue
    };
    this.personnel.push(selValue);
    this.empInput.nativeElement.value = '';
    this.ctrl.personnel.patchValue(""); 
  }

  selectedDepartment(event: MatAutocompleteSelectedEvent): void {
    const value = event.option.value;
    const selValue =  {
      departments_ids: value.id,
      dep_name: event.option.viewValue
    };
    this.deps.push(selValue);
    this.depInput.nativeElement.value = '';
    this.ctrl.department.patchValue(""); 
  }

  removePersonnel(personnel: PersonnelInterface): void {
    const index = this.personnel.indexOf(personnel);

    if (index >= 0) {
      this.personnel.splice(index, 1);
    }
  }

  removeDep(dep: DeptInterface): void {
    const index = this.deps.indexOf(dep);

    if (index >= 0) {
      this.deps.splice(index, 1);
    }
  }

  savePrintingPersonnel(i: number) {
    const incharge = this.personnel.map((el: PersonnelInterface) => {
      return el.personnel_ids;
    });

    const deps = this.deps.map((el: DeptInterface) => {
      return el.departments_ids;
    });

    const data = {
      personnel_ids: incharge.toString(),
      departments_ids: deps.toString()
    }
    
    this.dtrPrintingSvc.savePrintingPersonnel(data)
      .subscribe((response: ServerResponse) => {
        this.matSnackBar.open(response.statusText, 'OK', {
          duration: 3000
        });

        if (i == 0) this.matDialogRef.close();

        this.initForm();
        this.personnel = [];
        this.deps = [];

        this.getDepartments();
        this.getEmployees();
      });
  }
}
