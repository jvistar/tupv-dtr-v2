import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class DailyTimeRecordService {
  baseUrl: string = environment.backend.baseURL;

  constructor(private httpClient: HttpClient) {

  }

  applyAdjustments(data: any) {
    return this.httpClient
    .post(`${this.baseUrl}` + '/index.php/dtr_adjustments_con/apply_changes', data).pipe(
      retry(3),
      map((response: ServerResponse) => {
        return response;
      }),
    );
  }
}
