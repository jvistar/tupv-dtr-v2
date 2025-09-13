import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { DepartmentService } from 'src/app/core/services/department.service';
import { LogsService } from 'src/app/core/services/logs.service';
import { EditDepartmentComponent } from './edit-department/edit-department.component';
import { NewDepartmentComponent } from './new-department/new-department.component';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.scss']
})
export class DepartmentsComponent implements OnInit {
  displayedColumns: string[] = ['select', 'code', 'name', 'head', 'top', 'update'];
  departments: MatTableDataSource<DepartmentInterface>;
  selection = new SelectionModel<DepartmentInterface>(true, []);

  employees: any[];

  constructor(private departmentSvc: DepartmentService,
              private logsSvc: LogsService,
              private matSnackbar: MatSnackBar,
              private matDialog: MatDialog) { }

  ngOnInit(): void {
    this.getDepartments();
    this.getEmployees();
  }

  getEmployees() {
    this.logsSvc.getEmployees()
      .subscribe((response: any) => {
        this.employees = response;
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.departments ? this.departments.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.departments.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: DepartmentInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  getDepartments() {
    this.departmentSvc.getDepartments()
    .subscribe((response: DepartmentInterface[]) => {
      this.departments = new MatTableDataSource(response);
    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  addNewDepartment() {
    this.matDialog.open(NewDepartmentComponent, {
      width: "650px"
    }).afterClosed().subscribe(() => {
      this.getDepartments();
      this.selection = new SelectionModel<DepartmentInterface>(true, []);
    });
  }

  editDepartment() {
    const selectedDepartment = this.selection.selected;
    const depts = [] = this.departments.data;
    const emps = [] = this.employees;

    const depHead = selectedDepartment[0].dep_head;
    const top = selectedDepartment[0].top;

    const emp = emps.find(employee => employee.empname == depHead);
    const parentMgmt = depts.find(department => department.dep_name == top);

    const data = {
      id: selectedDepartment[0].id,
      dep_name: selectedDepartment[0].dep_name,
      dep_code: selectedDepartment[0].dep_code,
      dep_head: emp,
      top: parentMgmt
    };

    this.matDialog.open(EditDepartmentComponent, {
      width: "650px",
      data: data
    }).afterClosed().subscribe(() => {
      this.getDepartments();
      this.selection = new SelectionModel<DepartmentInterface>(true, []);
    });
  }

  deleteDepartment() {
    const confirm = this.matDialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirm Delete',
        message: 'Are you sure you want to delete this record? You cannot undo this action.',
        aButton: 'YES',
        nButton: 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe((response: boolean) => {
      if (response) {
        const selected = [] = this.selection.selected;
        let ids = [];

        selected.forEach((o, i, a) => {
          ids.push(o.id);
        });

        this.departmentSvc.deleteDepartment(ids)
          .subscribe((response: ServerResponse) => {
            if (response.ok) {
              this.matSnackbar.open('Department was successfully deleted.', '', {
                duration: 3000
              });

              this.getDepartments();
              this.selection = new SelectionModel<DepartmentInterface>(true, []);
            }
          }, (error: HttpErrorResponse) => {
            console.log(error);
          });
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.departments.filter = filterValue.trim().toLowerCase();
  }
}
