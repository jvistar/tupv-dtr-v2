import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DesignationInterface } from '../interfaces/designation-interface';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {
  baseUrl: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  getDesignations() {
    return this.httpClient
      .get<DesignationInterface[]>(`${this.baseUrl}` + '/index.php/designation_con/get_designations').pipe(
        retry(3),
        map((response: DesignationInterface[]) => {
          return response;
        }),
      );
  }

  saveNewDesignation(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/designation_con/save_new_designation', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  updateDesignation(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/designation_con/update_designation', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  deleteDesignations(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/designation_con/delete_designations', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
