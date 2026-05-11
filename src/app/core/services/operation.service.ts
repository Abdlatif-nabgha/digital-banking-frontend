import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { 
  CreditRequestDTO, 
  DebitRequestDTO, 
  TransferRequestDTO, 
  AccountHistoryDTO 
} from '../models/operation.model';
import { ApiResponse } from '../models/account.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/accounts`;

  getAccountHistory(accountId: string, page: number = 0, size: number = 10): Observable<ApiResponse<AccountHistoryDTO>> {
    return this.http.get<ApiResponse<AccountHistoryDTO>>(`${this.apiUrl}/${accountId}/history?page=${page}&size=${size}`);
  }

  credit(dto: CreditRequestDTO): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.apiUrl}/credit`, dto);
  }

  debit(dto: DebitRequestDTO): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.apiUrl}/debit`, dto);
  }

  transfer(dto: TransferRequestDTO): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.apiUrl}/transfer`, dto);
  }
}
