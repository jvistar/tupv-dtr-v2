import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Logs } from 'src/app/core/interfaces/logs';
import { ServerResponse } from 'src/app/core/interfaces/server-response';
import { DatePipe } from '@angular/common';
import { ConfirmDialogComponent } from 'src/app/core/confirm-dialog/confirm-dialog.component';
import { DailyTimeRecordService } from 'src/app/core/services/daily-time-record.service';

@Component({
  selector: 'app-adjust-dtr',
  templateUrl: './adjust-dtr.component.html',
  styleUrls: ['./adjust-dtr.component.scss']
})
export class AdjustDtrComponent implements OnInit {
  frmDtr: UntypedFormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: Logs,
              private matDialogRef: MatDialogRef<AdjustDtrComponent>,
              private fb: UntypedFormBuilder,
              private matDialog: MatDialog,
              private datePipe: DatePipe,
              private dtrSvc: DailyTimeRecordService) {
    this.frmDtr = this.fb.group({
      am_timein: data.timein_am ? datePipe.transform(data.timein_am, 'HH:mm') : '',
      am_timeout: data.timeout_am ? datePipe.transform(data.timeout_am, 'HH:mm') : '',
      pm_timein: data.timein_pm ? datePipe.transform(data.timein_pm, 'h:mm') : '',
      pm_timeout: data.timeout_pm ? datePipe.transform(data.timeout_pm, 'h:mm') : '',
    });
   }

  ngOnInit(): void {
  }

  applyAdjustments(): void {
    const confirm = this.matDialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirm Apply Adjustments',
        message: 'Are you sure you want to apply these changes?',
        aButton: 'Yes',
        nButton: 'Cancel'
      }
    });

    confirm.afterClosed().subscribe((response: Boolean) => {
      if (response) {
        let  timein_am = this.frmDtr.get('am_timein').value;
        let  timeout_am = this.frmDtr.get('am_timeout').value;
        let  timein_pm = this.frmDtr.get('pm_timein').value;
        let  timeout_pm = this.frmDtr.get('pm_timeout').value;
        
        const data = {
          'logid': this.data.id,
          'timein_am' : timein_am,
          'timeout_am' : timeout_am,
          'timein_pm' : timein_pm,
          'timeout_pm' : timeout_pm,
        }; 
        
        this.dtrSvc.applyAdjustments(data)
          .subscribe((response: ServerResponse) => {
            if (response.ok) {
              this.matDialogRef.close(true);
            }
          });
      }
    });
  }

}
