import { Injectable } from '@angular/core';
import { map, catchError, retry } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { ServerResponse } from '../interfaces/server-response';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class QrScannerService {
  baseUrl: string = environment.backend.baseURL;

  constructor(private httpClient: HttpClient) { }

  saveLog(data: any) {
    return this.httpClient
    .post(`${this.baseUrl}` + '/index.php/scanner_con/save_log', data).pipe(
      retry(3),
      map((response: ServerResponse) => {
        return response;
      }),
    );
  }
}
