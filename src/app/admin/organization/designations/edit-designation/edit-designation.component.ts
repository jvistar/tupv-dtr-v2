import { Component, OnInit, Inject, AfterViewInit, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DesignationInterface } from 'src/app/core/interfaces/designation-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { DesignationService } from 'src/app/core/services/designation.service';

@Component({
  selector: 'app-edit-designation',
  templateUrl: './edit-designation.component.html',
  styleUrls: ['./edit-designation.component.scss']
})
export class EditDesignationComponent implements OnInit, AfterViewInit, AfterViewChecked {
  frmDesignation: UntypedFormGroup;
  constructor(private designationSvc: DesignationService,
              private matDialog: MatDialog,
              private matSnackBar: MatSnackBar,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<EditDesignationComponent>,
              private readonly changeDetectorRef: ChangeDetectorRef,
              @Inject(MAT_DIALOG_DATA) public data: DesignationInterface) {
   }

  ngOnInit(): void {
    this.frmDesignation = this.fb.group({
      id: [null, [Validators.required]],
      alias: [null],
      title: [null, [Validators.required]]
    });
  }

  ngAfterViewInit(): void {
    this.frmDesignation.patchValue({
      id: this.data.id,
      alias: this.data.alias,
      title: this.data.title
    });
  }

  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
  }

  updateDesignation() {
    if (!this.frmDesignation.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = this.frmDesignation.value;

    this.designationSvc.updateDesignation(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('Designation was successfully updated.', null, {
            duration: 3000
          });

          this.matDialogRef.close();
        }
      });
  }


}
