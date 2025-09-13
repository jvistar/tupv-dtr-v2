import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Logs } from '../core/interfaces/logs';
import { TracerService } from '../core/services/tracer.service';
@Component({
  selector: 'app-tracer',
  templateUrl: './tracer.component.html',
  styleUrls: ['./tracer.component.scss']
})
export class TracerComponent implements OnInit {
  displayedColumns: string[] = ['time-in', 'lastname', 'firstname', 'mi', 'contact', 'department','address'];
  data: Logs[];
  constructor(private tracerSvc: TracerService) { }

  ngOnInit(): void {
    this.getAllTodaysLogs();
  }

  getAllTodaysLogs() {
    this.tracerSvc.getTodaysLogs()
    .subscribe((response: Logs[]) => {
      this.data = response;
    }, (error: HttpErrorResponse) => {
      console.log(error);
    });
  }
}
