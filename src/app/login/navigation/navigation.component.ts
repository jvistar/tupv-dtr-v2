import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { HashItService } from 'src/app/core/services/hash-it.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent implements OnInit {
  frmNavigation: FormGroup;

  constructor(private matDialog: MatDialog,
    private router: Router,
    private hashItSvc: HashItService,
    private matDialogRef: MatDialogRef<NavigationComponent>, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.frmNavigation = this.fb.group({
      page: [null, [Validators.required]],
      open: [false]
    });
  }

  cancel() {
    const data = {
      title: 'Confirm Cancel',
      message: 'Are you sure you want to cancel and log out of your account?',
      aButton: 'YES',
      nButton: 'NO'
    };

    this.matDialog.open(ConfirmDialogComponent, {
      data: data
    }).afterClosed().toPromise().then((response: any) => {
      if (response) {
        this.matDialogRef.close(true);
        return;
      }
    });
  }

  proceed() {
    const form = this.frmNavigation.value;

    if (form.page == 0) {
      this.router.navigate(['admin']);
    } else {
      if (form.open) {
        localStorage.setItem('window', this.hashItSvc.encodeBase64("1"));
      }

      this.router.navigate(['daily-time-record']);
    }

    this.matDialogRef.close(false);
  }

}
