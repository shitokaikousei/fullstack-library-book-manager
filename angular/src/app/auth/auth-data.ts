import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export type AccountRole = 'user' | 'admin';

export interface AuthCredentials {
  username: string;
  password: string;
  confirmPassword?: string;
  role?: AccountRole;
}

export interface AuthAccount {
  id: number;
  username: string;
  role: AccountRole;
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthData {
  private readonly apiUrl = 'http://localhost:3000/auth';

  constructor(private http: HttpClient) {}

  login(credentials: AuthCredentials): Observable<AuthAccount> {
    return this.http.post<AuthAccount>(`${this.apiUrl}/login`, credentials);
  }

  register(credentials: AuthCredentials): Observable<AuthAccount> {
    return this.http.post<AuthAccount>(`${this.apiUrl}/register`, credentials);
  }
}
