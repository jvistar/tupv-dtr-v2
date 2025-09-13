import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { catchError, map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private api: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  login(data: any) {
    return this.httpClient.post(`${this.api}/index.php/auth_con/auth`, data)
      .pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        })
      );
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
}
