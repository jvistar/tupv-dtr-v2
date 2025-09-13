import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss']
})
export class LogoutComponent implements OnInit {
  form: FormGroup;
  constructor(private router: Router, private fb: FormBuilder,
    private matSnackBar: MatSnackBar,
    private matDialogRef: MatDialogRef<LogoutComponent>) {

   }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.form = this.fb.group({
      password: [null, [Validators.required]]
    });
  }

  logout($event: any) {

    if ($event.which == 1 || $event.which == 13) {
      console.log($event);
      const pass = this.form.value;

      if (pass.password == "Qwerty123") {
        if (localStorage.getItem('window')) {
          localStorage.removeItem('window');
        }

        if (localStorage.getItem('token')) {
          localStorage.removeItem('token');
        }

        this.matDialogRef.close();
        this.router.navigate(['login']);
      } else {
        this.matSnackBar.open('Invalid administrator\'s password. Please try again.', 'OK', {
          duration: 3000
        });
      }
    }
  }

}
