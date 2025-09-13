import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DepartmentInterface } from '../interfaces/department-interface';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  baseUrl: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  getDepartments() {
    return this.httpClient
      .get<DepartmentInterface[]>(`${this.baseUrl}` + '/index.php/department_con/get_departments').pipe(
        retry(3),
        map((response: DepartmentInterface[]) => {
          return response;
        }),
      );
  }

  saveNewDepartment(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/department_con/save_new_department', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  updateDepartment(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/department_con/update_department', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  deleteDepartment(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/department_con/delete_departments', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
