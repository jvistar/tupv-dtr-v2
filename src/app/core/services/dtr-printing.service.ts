import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class DtrPrintingService {
  baseUrl: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  getPersonnelIncharge() {
    return this.httpClient
      .get<ServerResponse>(`${this.baseUrl}` + '/index.php/dtr_printing_con/index').pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  savePrintingPersonnel(data: any) {
    return this.httpClient
      .post<ServerResponse>(`${this.baseUrl}` + '/index.php/dtr_printing_con/save_printing_personnel', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  getUnassignmentDepartments() {
    return this.httpClient
      .get<ServerResponse>(`${this.baseUrl}` + '/index.php/dtr_printing_con/unassigned_departments').pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
