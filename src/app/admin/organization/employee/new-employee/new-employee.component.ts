import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { EmployeeInterface } from 'src/app/core/interfaces/employee-interface';
import { PositionInterface } from 'src/app/core/interfaces/position-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { DepartmentService } from 'src/app/core/services/department.service';
import { EmployeeService } from 'src/app/core/services/employee.service';
import { PositionService } from 'src/app/core/services/position.service';
import { SelectProfilePicComponent } from '../select-profile-pic/select-profile-pic.component';

@Component({
  selector: 'app-new-employee',
  templateUrl: './new-employee.component.html',
  styleUrls: ['./new-employee.component.scss']
})
export class NewEmployeeComponent implements OnInit, AfterViewInit {
  ranks: PositionInterface[];

  departmentsCtrl = new UntypedFormControl();
  filteredDepartments: Observable<any[]>;
  departments: Array<DepartmentInterface> = [];

  frmEmployee: UntypedFormGroup;

  photo: any = '';
  image: any = '/assets/images/default.jpg';

  menuTopLeftPosition =  {x: '0', y: '0'}
  @ViewChild(MatMenuTrigger, {static: true}) matMenuTrigger: MatMenuTrigger;
  constructor(private positionSvc: PositionService,
              private departmentSvc: DepartmentService,
              private employeeSvc: EmployeeService,
              private matDialog: MatDialog,
              private matDialogRef: MatDialogRef<NewEmployeeComponent>,
              private matSnackBar: MatSnackBar,
              private fb: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.initFormControls();
  }

  ngAfterViewInit(): void {
    Promise.resolve().then(() =>  this.getDepartments());
  }

  initFormControls() {
    this.frmEmployee = this.fb.group({
      idnum: [null, Validators.required],
      lname: [null, Validators.required],
      fname: [null, Validators.required],
      mname: [null],
      suffix: [null],
      contactno: [null],
      position: [null],
      status: [null],
      rank: [null],
      department: [null],
    });
  }

  get ctrl() { return this.frmEmployee.controls; }

  getRanksByPosition($event: any): void {
    this.positionSvc.getRanksByPosition($event.value)
      .subscribe((response: ServerResponse) => {
        this.ranks = response.data;
        console.log(this.ranks);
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

  _filterDepartments(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.departments.filter(dept => dept.dep_name.toLowerCase().indexOf(filterValue) === 0 || dept.dep_code.toLowerCase().indexOf(filterValue) === 0);
  }

  displayDepartment(dept: DepartmentInterface): string {
    return dept && dept.dep_name ? dept.dep_name : '';
  }

  saveNewEmployee(e: number) {
    if (!this.frmEmployee.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    let data = this.frmEmployee.value as EmployeeInterface;

    data['photo'] = this.photo ? this.photo : null;

    this.employeeSvc.saveNewEmployee(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('New employee record was successfully saved.', null, {
            duration: 3000
          });

          if (e === 0) {
            this.matDialogRef.close(true);
          } else {
            this.frmEmployee.reset();
          }
        }
      });
  }

  selectImage($event) {
    let picDlg: MatDialogRef<SelectProfilePicComponent>;
    if ($event) {
       picDlg = this.matDialog.open(SelectProfilePicComponent, {
        disableClose: true,
        data: $event
      });
    }

    picDlg.afterClosed().toPromise().then((response: any) => {
      if (response.select) {
        this.image = response.data ? response.data.base64 : '/assets/images/default.jpg';
        this.photo = response.data;

        console.log(this.image);
      }

      $event = null
    });
  }

  onRightClick($event: MouseEvent) {
    $event.preventDefault();

    if ($event.button == 2) {
      this.menuTopLeftPosition.x = $event.clientX + 'px';
      this.menuTopLeftPosition.y = $event.clientY + 'px';

      this.matMenuTrigger.openMenu();
    }
  }

  resetPhoto() {
    this.photo = '';
    this.image = '/assets/images/default.jpg';
  }

}
