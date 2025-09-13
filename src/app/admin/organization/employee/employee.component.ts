import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogInterface } from 'src/app/core/interfaces/confirm-dialog-interface';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { EmployeeInterface } from 'src/app/core/interfaces/employee-interface';
import { PositionInterface } from 'src/app/core/interfaces/position-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { DepartmentService } from 'src/app/core/services/department.service';
import { EmployeeService } from 'src/app/core/services/employee.service';
import { PositionService } from 'src/app/core/services/position.service';
import { SpinnerService } from 'src/app/core/services/spinner.service';
import { environment } from 'src/environments/environment';
import { EditEmployeeComponent } from './edit-employee/edit-employee.component';
import { NewEmployeeComponent } from './new-employee/new-employee.component';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  photoBaseUrl: string = environment.backend.baseURL + '/uploads/photos/'
  displayedColumns: string[] = ['select', 'photo', 'name', 'id', 'status', 'type', 'department', 'contact', 'active'];
  employees: MatTableDataSource<EmployeeInterface>;
  selection = new SelectionModel<EmployeeInterface>(true, []);

  departments: DepartmentInterface[];
  positions: PositionInterface[];

  constructor(private employeeSvc: EmployeeService,
              private departmentSvc: DepartmentService,
              private positionSvc: PositionService,
              public spinnerSvc: SpinnerService,
              private matSnackBar: MatSnackBar,
              private matDialog: MatDialog) {
              }

  ngOnInit(): void {
    this.getPositions();
    this.getDepartments();

    this.getEmployees();
  }

  getEmployees() {
    this.employeeSvc.getEmployees()
      .subscribe((response: EmployeeInterface[]) => {
        this.employees = new MatTableDataSource(response);
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.employees ? this.employees.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.employees.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: EmployeeInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.employees.filter = filterValue.trim().toLowerCase();
  }

  getPositions() {
    this.positionSvc.getPositions()
      .subscribe((response: Array<PositionInterface>) => {
        this.positions = response;
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  getDepartments() {
    this.departmentSvc.getDepartments()
    .subscribe((response: Array<DepartmentInterface>) => {
      this.departments = response;
    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  addNewEmployee() {
    this.matDialog.open(NewEmployeeComponent, {width: '964px'})
    .afterClosed().toPromise().then((response: boolean) => {
        this.getEmployees();
        this.selection = new SelectionModel<EmployeeInterface>(true, []);
    });
  }

  editEmployee() {
    const selectedEmployee = this.selection.selected;

    const dep = this.departments.find((o, i) => {
      return o.id == selectedEmployee[0].dep_id
    });

    const data = {
      id: selectedEmployee[0].id,
      idnum: selectedEmployee[0].idnum,
      lname: selectedEmployee[0].lname,
      fname: selectedEmployee[0].fname,
      mname: selectedEmployee[0].mname,
      suffix: selectedEmployee[0].suffix,
      contactno: selectedEmployee[0].contactno,
      emptype: selectedEmployee[0].emptype,
      estatus: selectedEmployee[0].estatus,
      rank_id: selectedEmployee[0].rank_id,
      department: dep,
      has_photo: selectedEmployee[0].has_photo,
      pic: selectedEmployee[0].pic,
    };

    this.matDialog.open(EditEmployeeComponent, {
      width: '964px',
      data: data
    }).afterClosed().toPromise().then((response: boolean) => {
      if (response) {
        this.getEmployees();
        this.selection = new SelectionModel<EmployeeInterface>(true, []);
      }
    });
  }

  deleteEmployee() {
    const dlgConfig: MatDialogConfig<ConfirmDialogInterface> = {
      data: { aButton: 'YES', nButton: 'CANCEL', title: 'Confirm Delete', message: 'Are you sure you want to delete this record? You cannot undo this action.'}
    };

    const confirm = this.matDialog.open(ConfirmDialogComponent, dlgConfig);

    confirm.afterClosed().toPromise().then((response: boolean) => {

      if (response) {
        const selected = [] = this.selection.selected;
        let ids = [];

        selected.forEach((o, i, a) => {
          ids.push(o.id);
        });

        this.employeeSvc.deleteEmployee(ids)
          .subscribe((response: ServerResponse) => {
            if(response.ok) {
              this.getEmployees();
              this.selection = new SelectionModel<EmployeeInterface>(true, []);
            }

            this.matSnackBar.open(response.statusText, 'OK', {duration: 3000});
          });
      }
    });
  }

}
