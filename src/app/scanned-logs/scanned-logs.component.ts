import { Component, OnInit, ViewChild, AfterViewInit, ElementRef, HostListener, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { LogsService } from '../core/services/logs.service';
import { Logs } from '../core/interfaces/logs';
import { OfficeDetail } from '../core/interfaces/office-detail';
import { Subscription } from 'rxjs';
import { SharedService } from '../core/services/shared.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MsgDialogComponent } from '../core/msg-dialog/msg-dialog.component';
import { QrScannerService } from '../core/services/qr-scanner.service';
import { ServerResponse } from '../core/interfaces/server-response';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LogoutComponent } from '../employee-daily-logs/logout/logout.component';

@Component({
  selector: 'app-scanned-logs',
  templateUrl: './scanned-logs.component.html',
  styleUrls: ['./scanned-logs.component.scss']
})
export class ScannedLogsComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['time-in', 'lastname', 'firstname', 'department'];
  displayedColumnsDtr: string[] = ['lastname', 'firstname', 'mi', 'type', 'time-in-am', 'time-out-am', 'time-in-pm', 'time-out-pm'];
  data: Logs[] = [];
  record: any;
  defaultImage = 'default.jpg';

  officeDetail: OfficeDetail;
  today = new Date();
  scanStartAt = 0;
  curQr: string = "";
  time: Date;

  @ViewChild("input") qrInput: ElementRef;
  @ViewChild("profilepic") profilePic: ElementRef;

  clickSubscription: Subscription;

  assets = environment.assets;
  constructor(private logsService: LogsService,
              private router: Router,
              private sharedSvc: SharedService,
              private snackBar: MatSnackBar,
              private matDialog: MatDialog,
              private cd: ChangeDetectorRef,
              private qrScannerSvc: QrScannerService) {
    this.clickSubscription = this.sharedSvc.getClickEvent()
      .subscribe(() => {
        this.getTodaysLogs();
      });

      setInterval(() => {
        this.time = new Date();
      }, 1000);
  }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.getTodaysLogs();

    document.getElementById('qr').focus();
    this.cd.detectChanges();
  }
  //@HostListener('document:keyup', ['$event'])
  @HostListener('window:keyup', ['$event'])
    keyEvent(ev: KeyboardEvent) {
      if (ev.key == "Enter") {
        if (!this.qrInput.nativeElement.value) {
          let tryDlg = this.matDialog.open(MsgDialogComponent, {
            data: {
              title: 'System',
              message: 'The system was not able to scan your ID. Please try again.',
              showBtn: false
            },
            width: '450px'
          });

          setInterval(() => {
            tryDlg.close();
            this.qrInput.nativeElement.value = "";
          }, 1000);

          tryDlg.afterClosed().subscribe(() => {
            this.reloadComponent();
          });
        } else {
          this.onScanQrCode(ev);
        }
      }
    }
  @HostListener('window:keyup.alt.l', ['$event'])
    handleKeyDown(ev: KeyboardEvent) {
      this.matDialog.open(LogoutComponent);
    }




  onScanQrCode(ev: KeyboardEvent) {
    if (ev.key === "Enter") {
      let elapsed = new Date().getTime();

      if ((elapsed - this.scanStartAt <= 3000) && this.qrInput.nativeElement.value == this.curQr) {
        this.snackBar.dismiss();
        let dlg = this.matDialog.open(MsgDialogComponent, {
          data: {
            title: 'System',
            message: 'Please wait... Currently reading your ID. Thank you...',
            showBtn: false
          },
          width: "450px"
        });

        setInterval(() => {
          dlg.close();
          this.reloadComponent();
        }, 3000);
      } else {
        this.scanQrCode();
      }
      this.curQr = this.qrInput.nativeElement.value;
      this.scanStartAt = elapsed;
    }
  }

  scanQrCode(): void {
    let id = this.qrInput.nativeElement.value;

    const time_logged = new Date();

    const data = {
      'id': id,
      'time_logged': time_logged,
      'office': 'DTR',
    };

    this.qrScannerSvc.saveLog(data)
      .subscribe((response: ServerResponse) => {
        console.log(response);
        if (response.statusText == '0' && !response.status) {
          let dlg = this.matDialog.open(MsgDialogComponent, {
            data: {
              title: 'System',
              message: 'Unable to find your ID Number in the database. Please try again. If message persists, please contact the System Administrator. Thank you. ',
              showBtn: false
            },
            width: "450px"
          });

           setInterval(() => {
            dlg.close();
            this.reloadComponent();
          }, 3000);
        }

        if (response.status == 200) {
          this.record = response.data;

          this.defaultImage = this.record.photo == 1 ? (this.record.idnum + '.jpg') : 'default.jpg';

          const snackbar = this.snackBar.open('Scan successfully completed. Thank you.', 'OK', {
            duration: 5000,
            horizontalPosition: "right"
          });

          snackbar.afterDismissed().subscribe(() => { // edit this later
            this.record = null;
            this.defaultImage = 'default.jpg';
          });

          this.qrInput.nativeElement.value = "";
          this.getTodaysLogs();
        }
      },(error: HttpErrorResponse) => {
        console.log(error);
      }
    );
  }

  getTodaysLogs(): void {
    this.logsService.getTodaysLogs('DTR')
    .subscribe((response: Logs[]) => {
      this.data = response;
    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }

  reloadComponent() {
    window.location.reload();
  }

  msToTime(ms: number) {
    return new Date(ms).toLocaleString().slice(11);
  }

  print(): void {
    this.router.navigateByUrl('/hrmo/dtr-preview');

  }

}
