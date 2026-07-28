import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { LoginRequest } from "../models/login-request";
import { LoginResponse } from "../models/login-response";

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:8000/api/token/';
  private refreshUrl = 'http://localhost:8000/api/token/refresh/';

  login(credenciales: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, credenciales);
  }

  refreshToken(): Observable<{ access: string }> {
    return this.http.post<{ access: string }>(this.refreshUrl, {
      refresh: localStorage.getItem('refresh_token')
    });
  }

  saveToken(response: LoginResponse): void {
    localStorage.setItem('access_token', response.access);
    localStorage.setItem('refresh_token', response.refresh);
  }

  updateAccessToken(access: string): void {
    localStorage.setItem('access_token', access);
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  getAccessToken(): string | null {
  return localStorage.getItem('access_token');
}

}
