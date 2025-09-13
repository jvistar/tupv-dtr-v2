import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PositionInterface } from 'src/app/core/interfaces/position-interface';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { MsgDialogComponent } from 'src/app/core/msg-dialog/msg-dialog.component';
import { PositionService } from 'src/app/core/services/position.service';

@Component({
  selector: 'app-edit-position',
  templateUrl: './edit-position.component.html',
  styleUrls: ['./edit-position.component.scss']
})
export class EditPositionComponent implements OnInit, AfterViewInit, AfterViewChecked {
  frmPosition: UntypedFormGroup;

  constructor(private matDialogRef: MatDialogRef<EditPositionComponent>,
              private fb: UntypedFormBuilder,
              @Inject(MAT_DIALOG_DATA) public data: PositionInterface,
              private matDialog: MatDialog,
              private positionSvc: PositionService,
              private matSnackBar: MatSnackBar,
              private readonly changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.frmPosition = this.fb.group({
      id: [null, [Validators.required]],
      title: [null, [Validators.required]],
      assoc: [null, [Validators.required]],
    });
  }

  ngAfterViewInit(): void {
    this.frmPosition.patchValue({
      id: this.data.id,
      title: this.data.title,
      assoc: this.data.assoc
    });
  }

  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
  }

  get ctrl() { return this.frmPosition.controls; }

  updatePosition() {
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

    this.positionSvc.updatePosition(data)
      .subscribe((response: ServerResponse) => {
        if (response.ok) {
          this.matSnackBar.open('Position was successfully updated.', null, {
            duration: 3000
          });

          this.matDialogRef.close();
        }
      });
  }
}
