// src/types/invoice.ts

export interface Transaction {
  customer: string;
  insurance: string;
  totalValue: string;
  status: string;
  userId: string;
  invoice: string;
  dueDate: string;
}
