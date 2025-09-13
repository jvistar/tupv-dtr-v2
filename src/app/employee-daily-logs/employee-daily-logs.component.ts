import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/environments/environment';
import { fadeInOut } from '../core/animations/greetings-ani';
import { Logs } from '../core/interfaces/logs';
import { ServerResponse } from '../core/interfaces/server-response';
import { MsgDialogComponent } from '../core/msg-dialog/msg-dialog.component';
import { LogsService } from '../core/services/logs.service';
import { QrScannerService } from '../core/services/qr-scanner.service';
import { LogoutComponent } from './logout/logout.component';

@Component({
  selector: 'app-employee-daily-logs',
  templateUrl: './employee-daily-logs.component.html',
  styleUrls: ['./employee-daily-logs.component.scss'],
  animations: [
    trigger('fadeInAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0 }),
          stagger(100, [
            animate('500ms ease-in-out', style({ opacity: 1 })),
          ]),
        ], { optional: true }),
      ]),
    ]), fadeInOut
  ]
})
export class EmployeeDailyLogsComponent implements OnInit {
  photoBaseUrl: string = environment.backend.baseURL + '/uploads/photos/';

  inputData: string = "";

  today: Date = new Date();
  time: Date;

  data: Logs[] = [];
  record: any;
  defaultImage = 'default.jpg';

  scanStartAt: number = 0;
  enterKeyPressed = false;

  showChildComponent = false;
  isScrolled = false;

  @ViewChild('list') list: ElementRef;

  outIsOpen: boolean = false;

  constructor(private matDialog: MatDialog,
    private snackBar: MatSnackBar,
    private logsService: LogsService,
    private qrScannerSvc: QrScannerService) {

      setInterval(() => {
        this.time = new Date();
      }, 1000);
     }

  ngOnInit(): void {
    window.addEventListener('blur', () => {
      if (window.document.title == "Daily Time Record") {
        const dialog = this.matDialog.getDialogById('alert-lost-focus');

        if (!dialog) {
          this.matDialog.open(MsgDialogComponent, {
            id: 'alert-lost-focus',
            data: {
              title: "Attention Required",
              message: "The window has lost focus. Please click OK to continue.",
              showBtn: true
            },
            disableClose: true
          });
        }
      }
    });

    this.getTodaysLogs();
  }

  @HostListener('window:keyup.alt.l', ['$event'])
    handleKeyDown(ev: KeyboardEvent) {
      this.outIsOpen = true;

      const out = this.matDialog.open(LogoutComponent, {
        disableClose: true
      })

      out.afterOpened().toPromise().then(() => {
        console.log('open');
        this.outIsOpen = true
      });
      out.afterClosed().toPromise().then(() => {
        this.inputData = "";
        this.outIsOpen = false
      });
    }

  @HostListener('window:keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const charCode = event.which || event.keyCode;
    const char = String.fromCharCode(charCode);
    if (/^[A-Za-z0-9]+$/.test(char)) {
      this.inputData += char;
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter") {

      if (this.outIsOpen) {return;}

      if (!this.enterKeyPressed) {
        this.enterKeyPressed = true;
        //this.showChildComponent = true; this is for greetings

        this.scanQrCode();
      } else {
        this.inputData = "";
        event.preventDefault();
        return;
      }

      setTimeout(() => {
        this.enterKeyPressed = false;
      }, 2000);

      this.inputData = "";
    }

    if (event.key === '-' || event.code == "Space") {
      this.inputData += event.key;
    }


  }

  @HostListener('window:scroll', ['$event'])
  onScroll() {
    const list = document.querySelector('.list') as HTMLElement;

    if (list.scrollTop > 0) {
      this.isScrolled = true;
    } else {
      this.isScrolled = false;
    }
  }

  scanQrCode(): void {
    let id = this.inputData;

    console.log(id);

    const time_logged = new Date();

    const data = {
      'id': id,
      'time_logged': time_logged,
      'office': 'DTR',
    };

    this.qrScannerSvc.saveLog(data)
      .subscribe((response: ServerResponse) => {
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
          }, 3000);
        }

        if (response.status == 200) {
          this.record = response.data;

          //this.defaultImage = this.record.photo == 1 ? (this.record.idnum + '.jpg') : 'default.jpg';

          this.defaultImage = this.record.pic != null ? (this.photoBaseUrl + this.record.pic) : 'default.jpg';

          const snackbar = this.snackBar.open('Scan successfully completed. Thank you.', null, {
            duration: 3000,
            horizontalPosition: "center",
            verticalPosition: "bottom"
          });

          snackbar.afterDismissed().toPromise().then(() => {
            this.record = null;
            this.defaultImage = 'default.jpg';
          });

          this.inputData = '';
          this.getTodaysLogs();

          const el = this.list.nativeElement;
          if (el.scrollTop !== 0) {
            el.scrollTo({
              top: 0,
              behavior: 'smooth'
            });
          }
        }
      },(error: HttpErrorResponse) => {
        this.inputData = "";
        console.log(error);
      }
    );
  }

  getTodaysLogs(): void {
    this.logsService.getTodaysLogs('DTR')
    .subscribe((response: Logs[]) => {
      this.data = response;
    }, (error: HttpErrorResponse) => {
      this.inputData = "";
      console.log(error);
    });
  }

  trackByFn(index: number, item: any) {
    return item.id;
  }

}
