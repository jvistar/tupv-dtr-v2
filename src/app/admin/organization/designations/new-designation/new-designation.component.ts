import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { DesignationService } from 'src/app/core/services/designation.service';

@Component({
  selector: 'app-new-designation',
  templateUrl: './new-designation.component.html',
  styleUrls: ['./new-designation.component.scss']
})
export class NewDesignationComponent implements OnInit {
  frmDesignation: UntypedFormGroup;

  constructor(private matDialog: MatDialog,
              private designationSvc: DesignationService,
              private matSnackBar: MatSnackBar,
              private fb: UntypedFormBuilder,
              private matDialogRef: MatDialogRef<NewDesignationComponent>) {
    this.frmDesignation = fb.group({
      alias: [null],
      title: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
  }

  saveNewDesignation(b: number) {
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

    this.designationSvc.saveNewDesignation(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('New designation was successfully saved.', null, {
            duration: 3000
          });

          if (b === 0) {
            this.matDialogRef.close(true);
          } else {
            this.frmDesignation.reset();
          }
        }
      });
  }

}
