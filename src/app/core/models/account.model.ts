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
