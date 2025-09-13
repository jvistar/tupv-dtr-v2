import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewInit, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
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
import { environment } from 'src/environments/environment';
import { SelectProfilePicComponent } from '../select-profile-pic/select-profile-pic.component';

@Component({
  selector: 'app-edit-employee',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.scss']
})
export class EditEmployeeComponent implements OnInit, AfterViewInit {
  photoBaseUrl: string = environment.backend.baseURL + '/uploads/photos/';

  ranks: PositionInterface[];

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
              private matSnackBar: MatSnackBar,
              private fb: UntypedFormBuilder,
              private matDialog: MatDialog,
              private matDialogRef: MatDialogRef<EditEmployeeComponent>,
              @Inject(MAT_DIALOG_DATA) public data: EmployeeInterface) {

              }
  ngOnInit(): void {
    this.initFormControls();
  }

  ngAfterViewInit(): void {
    this.frmEmployee.patchValue({
      rank: this.data.rank_id
    });

    Promise.resolve().then(() =>  {
      this.getDepartments();
      this.patchFormControls();
      this.getRanksByPosition(this.ctrl.position.value);
    });
  }

  initFormControls() {
    this.frmEmployee = this.fb.group({
      id: [null, Validators.required],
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
      has_photo: ['0'],
      pic: [null]
    });
  }

  patchFormControls() {
    this.frmEmployee.patchValue({
      id: this.data.id,
      idnum: this.data.idnum,
      lname: this.data.lname,
      fname: this.data.fname,
      mname: this.data.mname,
      suffix: this.data.suffix,
      contactno: this.data.contactno,
      position: this.data.emptype,
      status: this.data.estatus,
      department: this.data.department,
      has_photo: this.data.has_photo,
      pic: this.data.pic,
    });

    if (this.data.has_photo) {
      this.image = this.data.pic != null ? (this.photoBaseUrl + this.data.pic) : '/assets/images/default.jpg';
      console.log(this.image);
    }
  }

  get ctrl() { return this.frmEmployee.controls; }

  getRanksByPosition($event: any): void {

    this.positionSvc.getRanksByPosition($event instanceof Object ? $event.value : $event)
      .subscribe((response: ServerResponse) => {
        this.ranks = response.data;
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
        map((value: any) => typeof value === 'string' ? value : value.dep_name),
        map((dep_name: any) => dep_name ? this._filterDepartments(dep_name) : this.departments.slice())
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

  updateEmployee() {
    if (!this.frmEmployee.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Updating Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = this.frmEmployee.value as EmployeeInterface;

    data['photo'] = this.photo ? this.photo : null;

    this.employeeSvc.updateEmployee(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('Employee record was successfully updated.', null, {
            duration: 3000
          });

          this.matDialogRef.close(true);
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
