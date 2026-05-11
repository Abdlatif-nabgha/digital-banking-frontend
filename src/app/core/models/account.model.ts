export interface Account {
  id: string;
  type: 'SAVING' | 'CURRENT';
  balance: number;
  status: string;
  currency: string;
  createdAt: string;
  interestRate?: number; // For saving
  overDraft?: number; // For current
}

export interface SavingAccountRequestDTO {
  initialBalance: number;
  interestRate: number;
}

export interface CurrentAccountRequestDTO {
  initialBalance: number;
  overDraft: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}
