import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { PositionService } from 'src/app/core/services/position.service';

@Component({
  selector: 'app-new-position',
  templateUrl: './new-position.component.html',
  styleUrls: ['./new-position.component.scss']
})
export class NewPositionComponent implements OnInit {
  frmPosition: UntypedFormGroup;

  constructor(private fb: UntypedFormBuilder,
              private matDialog: MatDialog,
              private matDialogRef: MatDialogRef<NewPositionComponent>,
              private matSnackBar: MatSnackBar,
              private positionSvc: PositionService) {
    this.frmPosition = fb.group({
      title: [null, [Validators.required]],
      assoc: ['Faculty', [Validators.required]],
    });
  }

  ngOnInit(): void {
  }

  get ctrl() { return this.frmPosition.controls; }

  saveNewPosition(b: number) {
    if (!this.frmPosition.valid) {
      this.matDialog.open(MsgDialogComponent, {
        width: "350px",
        data: {
          title: "Saving Failed",
          message: "Please don't leave the required field empty.",
        }
      });

      return;
    }

    const data = this.frmPosition.value;

    this.positionSvc.savePosition(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('New position was successfully saved.', null, {
            duration: 3000
          });

          if (b === 0) {
            this.matDialogRef.close(true);
          } else {
            this.frmPosition.reset();
          }
        }
      });
  }
}
