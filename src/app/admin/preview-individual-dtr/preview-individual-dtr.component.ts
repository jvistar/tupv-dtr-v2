import { Component, OnInit, Inject, AfterViewInit } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { SpinnerService } from 'src/app/core/services/spinner.service';
import { SpinnerUiService } from '../../core/services/spinner-ui.service';
@Component({
  selector: 'app-preview-individual-dtr',
  templateUrl: './preview-individual-dtr.component.html',
  styleUrls: ['./preview-individual-dtr.component.scss']
})
export class PreviewIndividualDtrComponent implements OnInit, AfterViewInit{
  logs: any;
  coveredDate: any;
  isMultiple: boolean = false;
  dtr: any;

  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public data: any, public spinnerSvc: SpinnerService) {
    this.dtr = data.logs;
    this.coveredDate = data.coveredDate;

  }

  ngOnInit(): void {
    if (this.data.roster == 'Individual'){
      this.isMultiple = false;
      this.logs = [];
      for( let i = 0; i < (31 - this.dtr.length); i+=1) {
        this.logs.push(new Object());
      }

      this.dtr.map((o: any, x: number, arr: any) => {
        const d = o.date_log.toString().split(' ', 2);
        const dd = d.toString().split('-', 3);

        o['day'] = dd[2];

        this.logs.splice(parseInt(o['day'])-1, 0, o);
      });
    } else {
      this.isMultiple = true;
      this.logs = {};

      Object.keys(this.dtr).forEach(key => {

        this.logs[key] = [];
        this.logs[key].name = this.dtr[key][0].name;

        for( let i = 0; i < (31 - this.dtr[key].length); i+=1) {
          this.logs[key].push(new Object());
        }

        this.dtr[key].map((o: any, x: number, arr: any) => {
          const d = o.date_log.toString().split(' ', 2);
          const dd = d.toString().split('-', 3);

          o['day'] = dd[2];

          this.logs[key].splice(parseInt(o['day'])-1, 0, o);
        });
      });
    }
  }

  ngAfterViewInit(): void {
    this.spinnerSvc.hide();
  }

  print(): void {
    let printContents, popupWin;
    printContents = document.getElementById('print-area').innerHTML;
    popupWin = window.open('', '_blank');
    popupWin.document.open();
    popupWin.document.write(`
      <html>
        <head>
          <title>Daily Time Records</title>
          <style>

          @media print {
            table, tr, td, th {
              page-break-inside: avoid;
            }
            tr.page-break {

              page-break-before: before;
            }

            .civil {
              margin-top: 32px;
            }
          }


          .dtr-wrapper {
            margin: 0 32px;
            display: block;
            max-width: 575px
            }

            .dtr-heading {
                margin-top: 28px;
                margin-bottom: 6px;
            }

            .civil {
                font-size: 9pt;
            }

            .dtr-title {
                font-size: 12pt;
                font-weight: 500;
                margin-bottom: 22px;
            }

            .dtr-emp-name {
                width: 260px;
                text-align: center;
                font-weight: 500;
                border-bottom: 2px  solid #000;
                line-height: 22px;
            }

            .dtr-label {
                font-size: 8pt;
            }

            .extra-this.-container {
                width: 100%;
            }

            .dtr-extra-text {
                font-size: 9pt;
            }

            .dtr-extra-data {
                font-size: 10pt;
                text-indent: 8px;
                border-bottom: 1px solid #000;
            }

            .table-wrapper {
                margin-top: 6px;
            }

            table {
                width: 100%;
            }

            table, td {
                border: 1px solid #000;
                border-collapse: collapse;
            }

            .dtr-table-heading {
                text-align: center;
                font-size: 10pt;
            }

            .dtr-table-subheadings-custom {
                width: 180px;
                text-align: center;
                font-size: 9pt;
            }

            .dtr-table-subheadings {
                text-align: center;
                font-size: 9pt;
            }

            .dtr-no {
                width: 30px;
                font-size: 10pt;
                text-align: right;
            }

            .dtr-data {
                width: 80px;
                text-align: center;
                font-size: 10pt;
            }

            .dtr-border {
                border-left: 1px solid #fff;
                border-right: 1px solid #fff;
            }

            .border-line {
                width: 100%;
                height: 1px;
                border-bottom: 1px solid #000;
            }

          </style>
        </head>
    <body>
    ${printContents}
    </body>
      </html>`
    );
  }

}
