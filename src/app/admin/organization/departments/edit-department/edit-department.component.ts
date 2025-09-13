import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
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
  selector: 'app-edit-department',
  templateUrl: './edit-department.component.html',
  styleUrls: ['./edit-department.component.scss']
})
export class EditDepartmentComponent implements OnInit, AfterViewInit, AfterViewChecked {
  assets = environment.assets;

  depNameCtrl = new UntypedFormControl();
  depCodeCtrl = new UntypedFormControl();

  frmEditDepartment: UntypedFormGroup;

  constructor(private departmentSvc: DepartmentService,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<EditDepartmentComponent>,
              private matSnackbar: MatSnackBar,
              private matDialog: MatDialog,
              @Inject(MAT_DIALOG_DATA) public data: DepartmentInterface,
              private readonly changeDetectorRef: ChangeDetectorRef) {

      this.frmEditDepartment = this.fb.group({
        id: [null, Validators.required],
        dep_name: [null, Validators.required],
        dep_code: [null],
      });
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.frmEditDepartment.patchValue({
      id: this.data.id,
      dep_name: this.data.dep_name,
      dep_code: this.data.dep_code,
    });
  }

  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
  }

  get ctrl() { return this.frmEditDepartment.controls; }

  updateDepartment() {
    if (!this.frmEditDepartment.valid) {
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
      id: this.frmEditDepartment.value.id,
      dep_name: this.frmEditDepartment.value.dep_name,
      dep_code: this.frmEditDepartment.value.dep_code
    };

    this.departmentSvc.updateDepartment(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
            this.matSnackbar.open('Department details was successfully modified.', '', {
              duration: 3000
            });
            this.matDialogRef.close();
        }
      });
  }
}
