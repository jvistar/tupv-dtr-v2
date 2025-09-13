import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Logs } from '../../core/interfaces/logs' //'../core/interfaces/logs';
import { OfficeDetail } from '../../core/interfaces/office-detail';
import { LogsService } from '../../core/services/logs.service';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { AdjustDtrComponent } from './adjust-dtr/adjust-dtr.component';
import { SpinnerUiService } from '../../core/services/spinner-ui.service';
import { MatSidenav } from '@angular/material/sidenav';
import { ConfirmDialogComponent } from '../../core/confirm-dialog/confirm-dialog.component';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { SpinnerService } from '../../core/services/spinner.service';
import { PreviewIndividualDtrComponent } from '../preview-individual-dtr/preview-individual-dtr.component';
import { PreviewDtrComponent } from '../preview-dtr/preview-dtr.component';

@Component({
  selector: 'app-daily-time-record',
  templateUrl: './daily-time-record.component.html',
  styleUrls: ['./daily-time-record.component.scss']
})
export class DailyTimeRecordComponent implements OnInit {
  Object = Object;
  assets = environment.assets;
  officeDetail: OfficeDetail;
  logs: Logs[];
  frmFilter: FormGroup;
  enable: boolean = true;

  dtrData: Logs[];
  dtrIData: Logs[];
  query: boolean;

  loading: boolean = false;

  allSelected = false;
  @ViewChild('ctrlEStatus') skillSel: MatSelect;
  @ViewChild('drawer') drawer: MatSidenav;
  empStatus: any[];

  empCtrl = new FormControl();
  filteredEmployees: Observable<any[]>;
  employees: any[];

  constructor(private logsSvc: LogsService,
              private matDialog: MatDialog,
              private fb: FormBuilder,
              public spinnerSvc: SpinnerService,
              private matBottomSheet: MatBottomSheet) {


    this.frmFilter = this.fb.group({
      rosterType: 'undefined',
      coveredDate: this.fb.group({
        fromDate: new Date(),
        toDate: new Date()
      }),
      empStatus: [null],
    });

    this.empCtrl.disable();

    this.logsSvc.getEmployees()
      .subscribe((response: any[]) => {
        this.employees = response;
      });
  }

  ngOnInit(): void {
    if (localStorage.getItem('office')) {
      this.officeDetail = JSON.parse(localStorage.getItem('office'));
    }

    this.generateDtr();
  }

  _filterEmployee(value: string): any[] {
    const filterValue = value.toLowerCase();

    return this.employees.filter(employee => employee.empname.toLowerCase().indexOf(filterValue) === 0);
  }

  displayEmployee(employee: any): string {
    return employee && employee.empname ? employee.empname : '';
  }


  filterChange(event: MatSelectChange): void {
    if (event.value === 'Individual') {
      this.empCtrl.enable();
      this.frmFilter.get('empStatus').disable();
      this.filteredEmployees = this.empCtrl.valueChanges
          .pipe(
          startWith(''),
          map(value => typeof value === 'string' ? value : value.empname),
          map(empname => empname ? this._filterEmployee(empname) : this.employees.slice())
        );
    } else {
      this.empCtrl.disable();
      this.empCtrl.patchValue({
        idnum: '',
        empname: '',
        has_photo: ''
      });
      this.frmFilter.get('empStatus').enable();
      this.logsSvc.getEstatusByEType(event.value)
        .subscribe((response: any) => {
          this.empStatus = response;
        });
    }
  }

  generateDtr(): void  {
    //this.spinner.spin$.next(true);
    let data = {
      emptype: this.frmFilter.get('rosterType').value,
      coveredDate: this.frmFilter.get('coveredDate').value,
      employee: this.empCtrl.value ? this.empCtrl.value.idnum : '',
      empStatus: this.frmFilter.get('empStatus').value
    };

    setTimeout(()=>{
      this.logsSvc.generateDtr(data)
        .subscribe((response: Logs[]) => {
            this.dtrData = response;

            let result = response.reduce(function (a, o) {
              a[o.date_log.toString()] = a[o.date_log.toString()] || [];
              o.name = o.lname + ', ' + o.fname + (o.mname ? (' ' + o.mname.charAt(0) + '.') : '');
              a[o.date_log.toString()].push(o);

              return a;
            }, Object.create(null));

            let iDtr = response.reduce(function (a, o) {
              a[o.idno] = a[o.idno] || [];
              o.name = o.lname + ', ' + o.fname + (o.mname ? (' ' + o.mname.charAt(0) + '.') : '');
              a[o.idno].push(o);

              return a;
            }, Object.create(null));


            this.dtrIData = iDtr;
            this.logs = result;

            this.drawer.close();
            //this.spinner.spin$.next(false);
          });
      }, 1000);
  }

  openAdjustDTR(log: Logs): void {
    const dialog = this.matDialog.open(AdjustDtrComponent, {
      data: log,
    });

    dialog.afterClosed()
      .subscribe((response: boolean) => {
        if (response) this.generateDtr();
      });
  }

  deleteDtrById(dtr: Logs) {
    const confirm = this.matDialog.open(ConfirmDialogComponent, {
      data: {
        'title': 'Confirm Delete',
        'message': 'Are you sure you want to delete this record? You cannot undo this action.',
        'aButton': 'YES',
        'nButton': 'CANCEL'
      }
    });

    confirm.afterClosed().subscribe(response => {
      if (response) {
        this.logsSvc.deleteDtrById(dtr.id)
          .subscribe((response: any) => {
            if (response.status == 200) {
              this.generateDtr();
            }
          });
      }
    });

  }

  previewLogs(): void {
    this.spinnerSvc.show();
    setTimeout(() => {
      this.matBottomSheet.open(PreviewDtrComponent, {
        panelClass: [],
        data: {
          data: this.logs,
          roster: this.frmFilter.get('rosterType').value
        }
      }).afterOpened().toPromise().then(() => {
        this.spinnerSvc.hide();
      });
    }, 1000);
  }

  previewIndividualDtr(): void {
    this.spinnerSvc.show();
    const roster = this.frmFilter.get('rosterType').value;

    setTimeout(() => {
      this.matBottomSheet.open(PreviewIndividualDtrComponent, {
        panelClass: [],
        data: { 'logs': (roster == 'Individual' ? this.dtrData : this.dtrIData),
                'coveredDate': this.frmFilter.get('coveredDate').value,
                'roster': roster }
      });
    }, 1000);
  }
}
