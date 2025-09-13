import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, retry } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PositionInterface } from '../interfaces/position-interface';
import { ServerResponse } from '../interfaces/server-response';

@Injectable({
  providedIn: 'root'
})
export class PositionService {
  baseUrl: string = environment.backend.baseURL;
  constructor(private httpClient: HttpClient) { }

  getPositions() {
    return this.httpClient
      .get<PositionInterface[]>(`${this.baseUrl}` + '/index.php/position_con/get_positions').pipe(
        retry(3),
        map((response: PositionInterface[]) => {
          return response;
        }),
      );
  }

  savePosition(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/position_con/save_new_position', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  updatePosition(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/position_con/update_position', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  deletePositions(data: any) {
    return this.httpClient
      .post(`${this.baseUrl}` + '/index.php/position_con/delete_positions', data).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }

  getRanksByPosition(position: string) {
    return this.httpClient
      .post(`${this.baseUrl}/index.php/position_con/get_rank_by_position`, position).pipe(
        retry(3),
        map((response: ServerResponse) => {
          return response;
        }),
      );
  }
}
