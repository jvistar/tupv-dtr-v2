import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { EmployeeInterface } from 'src/app/core/interfaces/employee-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { UserInterface } from 'src/app/core/interfaces/user-inteface';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { EmployeeService } from 'src/app/core/services/employee.service';
import { UsersService } from 'src/app/core/services/users.service';

@Component({
  selector: 'app-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.scss']
})
export class NewUserComponent implements OnInit {
  frmUser: FormGroup;

  userWOAccounts: Array<UserInterface> = [];
  filteredEmployees: Observable<any[]>;

  users: Array<UserInterface> = [];

  constructor(private fb: FormBuilder,
              private matDialog: MatDialog,
              private matSnackBar: MatSnackBar,
              private matDialogRef: MatDialogRef<NewUserComponent>,
              private userSvc: UsersService,
              private employeeSvc: EmployeeService) { }

  ngOnInit(): void {
    this.initFormControls();
    this.getUserWOAccounts();
  }

  initFormControls(): void {
    this.frmUser = this.fb.group({
      employee: [null, Validators.required],
      username: [null, Validators.required],
      level: ['4', Validators.required],
    });
  }

  get ctrl() { return this.frmUser.controls; }

  getUserWOAccounts() {
    this.userSvc.getUsersWOAccounts()
      .subscribe((response: Array<UserInterface>) => {
        this.userWOAccounts = response;

        this.filteredEmployees = this.ctrl.employee.valueChanges
          .pipe(
          startWith(''),
          map(value => typeof value === 'string' ? value : value.name),
          map(empname => empname ? this._filterEmployees(empname) : this.userWOAccounts.slice())
        );

      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  getUsers() {
    this.userSvc.getUsers()
      .subscribe((response: UserInterface[]) => {
        this.users = response;
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  _filterEmployees(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.userWOAccounts.filter(emp => emp.lname.toLowerCase().indexOf(filterValue) === 0 || emp.fname.toLowerCase().indexOf(filterValue) === 0);
  }

  displayEmployee(emp: EmployeeInterface): string {
    return emp && (emp.lname || emp.fname)  ? (emp.lname.concat(', ', emp.fname, ' ', (emp.mname ? (emp.mname.charAt(0).concat('.')) : ''))) : '';
  }

  setUsername($event: MatAutocompleteSelectedEvent) {
    const selectedOpt = $event.option;

    this.frmUser.patchValue({
      username: selectedOpt.value.idnum
    });
  }

  saveNewUser(e: number): void {
    if (!this.frmUser.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = this.frmUser.value as UserInterface;

    this.userSvc.saveNewUser(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          if (response.status == 201) {
            this.matSnackBar.open(response.statusText, 'OK', {
              duration: 3000
            });

            return;
          }

          this.matSnackBar.open('New user was successfully created.', 'OK', {
            duration: 3000
          });

          if (e === 0) {
            this.matDialogRef.close(true);
          } else {
            this.frmUser.reset();
          }

          this.getUserWOAccounts();
        }
      });
  }

}
