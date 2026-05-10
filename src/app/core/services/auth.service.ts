import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest, UserDetails } from '../models/auth.model';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private apiUrl = `${environment.apiUrl}/auth`;

  // Signals for state management
  public currentUser = signal<UserDetails | null>(null);
  public isAuthenticated = signal<boolean>(false);
  public isLoading = signal<boolean>(false);

  constructor() {
    this.checkToken();
  }

  private parseJwt(token: string) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch(e) {
      return null;
    }
  }

  private checkToken() {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = this.parseJwt(token);
        if (decoded && decoded.exp * 1000 > Date.now()) {
          this.currentUser.set({ email: decoded.sub || decoded.email, firstName: 'User', lastName: '' });
          this.isAuthenticated.set(true);
        } else {
          this.logout(true);
        }
      } catch {
        this.logout(true);
      }
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        if (response.success && response.data?.accessToken) {
          localStorage.setItem('token', response.data.accessToken);
          
          const decoded = this.parseJwt(response.data.accessToken);
          const userDetails = { email: decoded?.sub || credentials.email, firstName: 'User', lastName: '' };
          
          this.currentUser.set(userDetails);
          this.isAuthenticated.set(true);
          this.toastr.success('Welcome back!', 'Login Successful');
          this.router.navigate(['/dashboard']);
        }
      }),
      catchError(this.handleError.bind(this)),
      tap(() => this.isLoading.set(false), () => this.isLoading.set(false))
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap(response => {
        if (response.success) {
          this.toastr.success('Registration successful. Please verify your email.', 'Success');
          this.router.navigate(['/auth/login']);
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.error?.message === 'Email is already in use' || error.error?.message?.includes('already exists')) {
          this.toastr.error('Email already exists. Please login instead.', 'Registration Failed', {
            positionClass: 'toast-top-right'
          });
        } else {
          this.toastr.error(error.error?.message || 'Registration failed', 'Error');
        }
        return throwError(() => error);
      }),
      tap(() => this.isLoading.set(false), () => this.isLoading.set(false))
    );
  }

  verifyEmail(token: string): Observable<AuthResponse> {
    this.isLoading.set(true);
    return this.http.get<AuthResponse>(`${this.apiUrl}/verify?token=${token}`).pipe(
      tap(response => {
        if (response.success) {
          this.toastr.success('Email verified successfully. You can now login.', 'Success');
        }
      }),
      catchError(this.handleError.bind(this)),
      tap(() => this.isLoading.set(false), () => this.isLoading.set(false))
    );
  }

  logout(skipRedirect = false) {
    localStorage.removeItem('token');
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    if (!skipRedirect) {
      this.router.navigate(['/']);
    }
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.message || 'An unexpected error occurred';
    this.toastr.error(message, 'Error');
    return throwError(() => error);
  }
}
