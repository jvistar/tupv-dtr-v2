import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ServerResponse } from '../interfaces/server-response';
import { UserInterface } from '../interfaces/user-inteface';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  baseUrl = environment.backend.baseURL;

  constructor(private httpClient: HttpClient) { }

  getUsers(): Observable<UserInterface[]> {
    return this.httpClient
      .get<UserInterface[]>(`${this.baseUrl}` + '/index.php/user_con/index').pipe(
        retry(3),
        map((response: UserInterface[]) => {
          return response;
        }),
      );
  }

  getUsersWOAccounts(): Observable<UserInterface[]> {
    return this.httpClient
      .get<UserInterface[]>(`${this.baseUrl}` + '/index.php/user_con/get_users').pipe(
        retry(3),
        map((response: UserInterface[]) => {
          return response;
        }),
      );
  }

  saveNewUser(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/user_con/save_new_user', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
