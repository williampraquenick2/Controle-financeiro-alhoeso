
export enum TransactionType {
  ENTRY = 'ENTRADA',
  EXIT = 'SAIDA'
}

export type EntryCategory = 
  | 'Saldo Anterior' 
  | 'Taxa' 
  | 'Venda Alho' 
  | 'Venda Tempero';

export type ExitCategory = 
  | 'Adesivo' | 'Vivo' | 'VIAGEM' | 'UBER' | 'TEMPERO' | 'SEM PARAR' 
  | 'SALÁRIO' | 'SACOLA' | 'POTE 500G' | 'POTE 250G' | 'OUTROS' 
  | 'NUBANK' | 'MERCADO' | 'MC DONALDS' | 'LUVA PARA O ALHO' 
  | 'ITEM PARA TEMPERO' | 'GASOLINA' | 'FUNCIONÁRIO' | 'DIVULGAÇÃO' 
  | 'DIARISTA' | 'DAS' | 'CONVENIO' | 'CONTA DE LUZ' | 'CONTA DE AGUA' 
  | 'CLARI' | 'CARTAO WILLIAM' | 'CARTAO FERNANDA' | 'APP';

export type Category = EntryCategory | ExitCategory;

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: Category;
  value: number;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  salePrice: number;
  profitPerUnit: number;
}

export interface SaleLog {
  id: string;
  date: string;
  productId: string;
  quantity: number;
  totalProfit: number;
  totalValue: number;
}

export interface Debtor {
  id: string;
  name: string;
  amountOwed: number;
}

export interface FinancialState {
  cash: number;
  emergencyFund: number;
  transactions: Transaction[];
  products: Product[];
  saleLogs: SaleLog[];
  debtors: Debtor[];
}
