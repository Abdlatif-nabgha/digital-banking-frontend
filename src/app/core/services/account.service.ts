import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Account, ApiResponse, SavingAccountRequestDTO, CurrentAccountRequestDTO } from '../models/account.model';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/accounts`;

  public accounts = signal<Account[]>([]);
  public isLoading = signal<boolean>(false);

  loadAccounts(): Observable<ApiResponse<Account[]>> {
    this.isLoading.set(true);
    return this.http.get<ApiResponse<Account[]>>(`${this.apiUrl}/mine`).pipe(
      tap(response => {
        if (response.success) {
          this.accounts.set(response.data);
        }
        this.isLoading.set(false);
      }),
      tap({ error: () => this.isLoading.set(false) })
    );
  }

  createSavingAccount(dto: SavingAccountRequestDTO): Observable<ApiResponse<Account>> {
    return this.http.post<ApiResponse<Account>>(`${this.apiUrl}/saving`, dto).pipe(
      tap(response => {
        if (response.success) {
          this.accounts.update(accs => [...accs, response.data]);
        }
      })
    );
  }

  createCurrentAccount(dto: CurrentAccountRequestDTO): Observable<ApiResponse<Account>> {
    return this.http.post<ApiResponse<Account>>(`${this.apiUrl}/current`, dto).pipe(
      tap(response => {
        if (response.success) {
          this.accounts.update(accs => [...accs, response.data]);
        }
      })
    );
  }
}
