import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from 'src/app/models/user.model';
import { environment } from 'src/environments/environment';

export interface LoginResponse {
  access_token: string;
  user: User;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user$ = new BehaviorSubject<User | null>(null);

  constructor(private http: HttpClient) {
    const saved = localStorage.getItem('user');
    if (saved) {
      this.user$.next(JSON.parse(saved));
    }
  }

  login(email: string, password: string) {
    return this.http.post<{ data: LoginResponse }>(
      `${environment.API_URL}/auth/login`,
      {
        email,
        password,
      }
    );
  }

  setUser(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
    this.user$.next(user);
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  register(data: any) {
    return this.http.post(`${environment.API_URL}/auth/register`, data);
  }
}
