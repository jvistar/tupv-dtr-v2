import { SelectionModel } from '@angular/cdk/collections';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { UserInterface } from 'src/app/core/interfaces/user-inteface';
import { SpinnerService } from 'src/app/core/services/spinner.service';
import { UsersService } from 'src/app/core/services/users.service';
import { NewUserComponent } from './new-user/new-user.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  displayedColumns: string[] = ['select', 'active', 'name', 'uname', 'level', 'times', 'login', 'visibility'];
  users: MatTableDataSource<UserInterface>;
  selection = new SelectionModel<UserInterface>(true, []);

  constructor(private userSvc: UsersService,
              private matDialog: MatDialog,
              public spinnerSvc: SpinnerService,
              private fb: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this.userSvc.getUsers()
      .subscribe((response: UserInterface[]) => {
        this.users = new MatTableDataSource(response);
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.users ? this.users.data.length : 0;
    return numSelected === numRows;
  }

  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.users.data.forEach(row => this.selection.select(row));
  }

  checkboxLabel(row?: UserInterface): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.users.filter = filterValue.trim().toLowerCase();
  }

  addNewUser(): void {
    this.matDialog.open(NewUserComponent, {
      width: '450px',
      disableClose: true
    }).afterClosed().subscribe((result: boolean) => {
        this.getUsers();
        this.selection = new SelectionModel<UserInterface>(true, []);
    });
  }
}
