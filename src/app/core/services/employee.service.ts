import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { EmployeeInterface } from '../interfaces/employee-interface';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  baseUrl: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  getEmployees() {
    return this.httpClient
      .get<EmployeeInterface[]>(`${this.baseUrl}` + '/index.php/employee_con/index').pipe(
        retry(3),
        map((response: EmployeeInterface[]) => {
          return response;
        }),
      );
  }

  saveNewEmployee(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/employee_con/save_new_employee', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  updateEmployee(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/employee_con/update_employee', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  deleteEmployee(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/employee_con/delete_employee', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
