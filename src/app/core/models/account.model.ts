export interface Account {
  id: string;
  balance: number;
  createdAt: string;
  status: string;
  currency: string;
  type: 'SavingAccount' | 'CurrentAccount';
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
