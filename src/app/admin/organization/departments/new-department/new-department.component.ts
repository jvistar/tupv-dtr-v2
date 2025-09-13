import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { DepartmentInterface } from 'src/app/core/interfaces/department-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { DepartmentService } from 'src/app/core/services/department.service';
import { LogsService } from 'src/app/core/services/logs.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-new-department',
  templateUrl: './new-department.component.html',
  styleUrls: ['./new-department.component.scss']
})
export class NewDepartmentComponent implements OnInit {
  assets = environment.assets;

  depNameCtrl = new UntypedFormControl();
  depCodeCtrl = new UntypedFormControl();

  frmNewDepartment: UntypedFormGroup;

  constructor(private departmentSvc: DepartmentService,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<NewDepartmentComponent>,
              private matSnackbar: MatSnackBar,
              private matDialog: MatDialog) {

    this.frmNewDepartment = this.fb.group({
      dep_name: [null, Validators.required],
      dep_code: [null],
    });

  }

  ngOnInit(): void {

  }

  get ctrl() { return this.frmNewDepartment.controls; }

  saveNewDepartment(event: number) {
    if (!this.frmNewDepartment.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = {
      dep_name: this.ctrl.dep_name.value,
      dep_code: this.ctrl.dep_code.value
    };

    this.departmentSvc.saveNewDepartment(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          if (event === 0) {
            this.matSnackbar.open('New Department was successfully saved.', '', {
              duration: 3000
            });
            this.matDialogRef.close();
          } else {
            this.matSnackbar.open('New Department was successfully saved.', '', {
              duration: 3000
            });
            this.frmNewDepartment.reset();
          }
        }
      });

  }
}
