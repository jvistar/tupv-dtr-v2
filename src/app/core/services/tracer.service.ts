import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Logs } from '../interfaces/logs';

@Injectable({
  providedIn: 'root'
})
export class TracerService {
  baseUrl: string = environment.backend.baseURL;

  constructor(private httpClient: HttpClient) { }

  getTodaysLogs(): Observable<Logs[]> {
    return this.httpClient
      .get<Logs[]>(`${this.baseUrl}` + '/index.php/logs_con/get_all_todays_logs').pipe(
        retry(3),
        map((response: Logs[]) => {
          return response;
        }),
      );
  }
}
