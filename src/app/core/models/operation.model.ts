export interface OperationResponseDTO {
  id: number;
  operationDate: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT' | 'TRANSFER';
  description: string;
}

export interface AccountHistoryDTO {
  accountId: string;
  balance: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  operationDTOS: OperationResponseDTO[];
}

export interface CreditRequestDTO {
  accountId: string;
  amount: number;
  description: string;
}

export interface DebitRequestDTO {
  accountId: string;
  amount: number;
  description: string;
}

export interface TransferRequestDTO {
  sourceId: string;
  destinationId: string;
  amount: number;
  description: string;
}
