import { HttpErrorResponse } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ServerResponse } from '../core/interfaces/server-response';
import { UserLoginDetailInterface } from '../core/interfaces/user-login-detail';
import { HashItService } from '../core/services/hash-it.service';
import { LoginService } from '../core/services/login.service';
import { NavigationComponent } from './navigation/navigation.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  frmLogin: FormGroup;
  userLoginDetail: UserLoginDetailInterface;

  constructor(private fb: FormBuilder,
    private matSnackBar: MatSnackBar,
    private matDialog: MatDialog,
    private hashItSvc: HashItService,
    private loginSvc: LoginService, private router: Router) { }

  ngOnInit(): void {
    this.initForm();

  }

  initForm() {
    this.frmLogin = this.fb.group({
      username: [null, Validators.required],
      password: [null, Validators.required]
    });
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      this.login();
    }
  }

  login() {
    const data = this.frmLogin.value;

    this.loginSvc.login(data)
      .subscribe((response: ServerResponse) => {
          if (response.ok) {
            this.userLoginDetail = response.data;

            localStorage.setItem('token', this.hashItSvc.encodeBase64(JSON.stringify(this.userLoginDetail)));

            if (this.userLoginDetail.level == 0) {
              this.matDialog.open(NavigationComponent, {
                disableClose: true
              }).afterClosed().toPromise().then((response: any) => {
                if (response) {
                  localStorage.removeItem('token');
                }
              });
            } else if (this.userLoginDetail.level == 2) {
              this.router.navigate(['admin']);
            }
          } else {
            console.log('not ok');
            this.matSnackBar.open(response.statusText, 'OK', {duration: 3000});
          }
      }, (error: HttpErrorResponse) => {
        console.log(error);
      });
  }
}
