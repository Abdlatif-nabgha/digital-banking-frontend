import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AuthResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  enabled: boolean;
}

export interface TokenData {
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8085/auth';

  constructor(private http: HttpClient) {}

  register(data: any): Observable<AuthResponse<UserData>> {
    return this.http.post<AuthResponse<UserData>>(`${this.apiUrl}/register`, data);
  }

  login(data: any): Observable<AuthResponse<TokenData>> {
    return this.http.post<AuthResponse<TokenData>>(`${this.apiUrl}/login`, data);
  }

  refresh(refreshToken: string): Observable<AuthResponse<TokenData>> {
    return this.http.post<AuthResponse<TokenData>>(`${this.apiUrl}/refresh`, { refreshToken });
  }

  verify(token: string): Observable<AuthResponse<any>> {
    const params = new HttpParams().set('token', token);
    return this.http.get<AuthResponse<any>>(`${this.apiUrl}/verify`, { params });
  }
}
