import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DtrPrintingInterface } from 'src/app/core/interfaces/dtr-printing-interface';
import { EmployeeInterface } from 'src/app/core/interfaces/employee-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { UserInterface } from 'src/app/core/interfaces/user-inteface';
import { DtrPrintingService } from 'src/app/core/services/dtr-printing.service';
import { UsersService } from 'src/app/core/services/users.service';
import { NewDtrPrintingPersonnelComponent } from './new-dtr-printing-personnel/new-dtr-printing-personnel.component';


interface PersonnelDepartment {
  id: string;
  personnel: Personnel[];
  departments: Department[];
}

interface Personnel {
  idnum: string;
  empname: string;
}

interface Department {
  dep_code: string;
  dep_name: string;
}


@Component({
  selector: 'app-dtr-printing-incharge',
  templateUrl: './dtr-printing-incharge.component.html',
  styleUrls: ['./dtr-printing-incharge.component.scss']
})
export class DtrPrintingInchargeComponent implements OnInit {
  displayedColumns: string[] = ['select', 'inchage', 'departments'];

  displayedColumns2: string[] = ['unassigned'];

  dataSource = new MatTableDataSource<any>();
  unassignedDepts = new MatTableDataSource<any>();
  selection = new SelectionModel<any>(true, []);



  constructor(private dtrPrintingSvc: DtrPrintingService,
    private matDialog: MatDialog, private userSvc: UsersService) { }

  ngOnInit(): void {
    this.getPersonnelIncharge();
    this.getUnassignedDepartments();
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource ? this.dataSource.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.dataSource.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: DtrPrintingInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  getPersonnelIncharge() {
    this.dtrPrintingSvc.getPersonnelIncharge()
      .subscribe((response: ServerResponse) => {
        this.dataSource = new MatTableDataSource(Object.values(response.data));
      });
  }

  getUnassignedDepartments() {
    this.dtrPrintingSvc.getUnassignmentDepartments()
      .subscribe((response: ServerResponse) => {
        console.log(response.data);
        this.unassignedDepts = new MatTableDataSource(response.data);
      });
  }

  newPrintingPersonnel() {
    this.matDialog.open(NewDtrPrintingPersonnelComponent, {
      width: "620px"
    }).afterClosed().toPromise().then(() => {
      this.getPersonnelIncharge();
      this.getUnassignedDepartments();
    });
  }

}
