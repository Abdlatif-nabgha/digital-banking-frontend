import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Account } from '../models/account.model';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}`;

  public accounts = signal<Account[]>([]);
  public isLoading = signal<boolean>(false);

  loadAccounts(): Observable<Account[]> {
    this.isLoading.set(true);
    // Assuming backend returns a list of accounts
    return this.http.get<Account[]>(`${this.apiUrl}/accounts/user`).pipe(
      tap(data => {
        this.accounts.set(data);
        this.isLoading.set(false);
      }),
      tap({ error: () => this.isLoading.set(false) })
    );
  }

  createSavingAccount(data: { interestRate: number; balance: number }): Observable<Account> {
    return this.http.post<Account>(`${this.apiUrl}/accounts/saving`, data).pipe(
      tap(newAccount => this.accounts.update(accs => [...accs, newAccount]))
    );
  }

  createCurrentAccount(data: { overDraft: number; balance: number }): Observable<Account> {
    return this.http.post<Account>(`${this.apiUrl}/accounts/current`, data).pipe(
      tap(newAccount => this.accounts.update(accs => [...accs, newAccount]))
    );
  }
}
