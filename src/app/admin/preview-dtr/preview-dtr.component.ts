import { AfterViewInit, Component, OnInit, Inject } from '@angular/core';
import { Logs } from '../../core/interfaces/logs';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-preview-dtr',
  templateUrl: './preview-dtr.component.html',
  styleUrls: ['./preview-dtr.component.scss']
})
export class PreviewDtrComponent implements OnInit, AfterViewInit {
  logs: Logs[] = [];
  
  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public data: any) {
    this.logs = data.data;
   }

  ngOnInit(): void {
    
  }

  ngAfterViewInit(): void {
    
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
            // .wrapper {
            //   page-break-before: always;
              
            // }

             @media print {
              .wrapper { page-break-after: always; }
              table { page-break-after:auto }
              tr    { page-break-inside:avoid; page-break-after:auto }
              td    { page-break-inside:avoid; page-break-after:auto }
              thead { display:table-header-group }
              // tfoot { display:table-footer-group }
             }

            .header-container {
              margin-bottom: 6px;
            }
        
            .header, .title {
                font-size: 12pt;
                font-weight: 500;
            }
        
            .address {
                font-size: 10pt;
            }
        
            .sub-header {
                font-size: 11pt;
                font-weight: 500;
            }
        
            .dtr-table {
                width: 100%;
            }
        
            .dtr-table, td {
                border: 1px solid #000;
                border-collapse: collapse;
            }
        
            .dtr-row1-head {
                height: 32px;
            }
        
            .dtr-row2-head {
                height: 32px;
            }
        
            .dtr-more {
                width: 32px;
            }
        
            .dtr-name {
                width: 280px;
                text-align: center;
            }
        
            .dtr-log {
                width: 80px;
                text-align: center;
            }
        
            .column-title, .no, .dtr-log {
                text-align: center;
            }
        
            .date-title, .date-data {
                font-size: 12pt;
                font-weight: 500;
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
