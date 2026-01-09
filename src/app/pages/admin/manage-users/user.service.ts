import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getallUsers() {
    return this.http.get<{data : User[]}>(`${environment.API_URL}/users`);
  }

  updateStatus(id: number, status: string) {
    return this.http.patch(`${environment.API_URL}/users/${id}/status`, {
      status,
    });
  }
}
