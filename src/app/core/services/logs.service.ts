import { Injectable } from '@angular/core';
import { HttpClient,HttpErrorResponse, HttpParams  } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { Logs } from '../interfaces/logs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LogsService {
  baseUrl: string = environment.backend.baseURL;

  constructor(private httpClient: HttpClient) {

   }


  getEmployees() {
    return this.httpClient
      .get<Logs[]>(`${this.baseUrl}` + '/index.php/logs_con/get_employees').pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }

  getTodaysLogs(office: string): Observable<Logs[]> {
    return this.httpClient
      .get<Logs[]>(`${this.baseUrl}` + '/index.php/logs_con/get_todays_logs', {params: {'office': office}}).pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }

//get_estatus_by_etype
  getEstatusByEType(empStatus: string) {
    return this.httpClient
      .get(`${this.baseUrl}` + '/index.php/logs_con/get_estatus_by_etype', {params: {'emp_status': empStatus}}).pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }

  generateDtr(data: any): Observable<Logs[]> {
    let curDate = new Date();
    let today = curDate.getFullYear() + '-' + (curDate.getMonth() + 1) + '-' + curDate.getDate();

    let roster = data.emptype;

    curDate = new Date(data.coveredDate.fromDate ? data.coveredDate.fromDate : today);
    let fromDate = curDate.getFullYear() + '-' + (curDate.getMonth() + 1) + '-' + curDate.getDate();

    curDate = new Date(data.coveredDate.toDate ? data.coveredDate.toDate : today);
    let toDate = curDate.getFullYear() + '-' + (curDate.getMonth() + 1) + '-' + curDate.getDate()

    return this.httpClient
      .get<Logs[]>(`${this.baseUrl}` + '/index.php/logs_con/generate_current_dtr', {
        params: {
          'roster': roster,
          'fromDate': fromDate,
          'toDate': toDate,
          'employee': data.employee ? data.employee : undefined,
          'empStatus' : data.empStatus ? data.empStatus.toString() : 'undefined'
          }
        })
      .pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }

  saveLog(data: Object) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/logs_con/save_log', data).pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }

  deleteDtrById(id: string) {
    return this.httpClient
    .get(`${this.baseUrl}` + '/index.php/logs_con/delete_dtr_by_id', {
      params: {
        'id': id,
        }
      })
    .pipe(
      retry(3),
      map((response: Logs[]) => {
        return response;
      }),
    );
  }

  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      console.error('An error occurred:', error.error.message);
    } else {
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // return an observable with a user-facing error message
    return throwError(
      'Something bad happened; please try again later.');
  }
}
