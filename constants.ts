
import { TransactionType, FinancialState } from './types';

export const ENTRY_CATEGORIES = [
  'Saldo Anterior', 'Taxa', 'Venda Alho', 'Venda Tempero'
];

export const EXIT_CATEGORIES = [
  'Adesivo', 'Vivo', 'VIAGEM', 'UBER', 'TEMPERO', 'SEM PARAR', 
  'SALÁRIO', 'SACOLA', 'POTE 500G', 'POTE 250G', 'OUTROS', 
  'NUBANK', 'MERCADO', 'MC DONALDS', 'LUVA PARA O ALHO', 
  'ITEM PARA TEMPERO', 'GASOLINA', 'FUNCIONÁRIO', 'DIVULGAÇÃO', 
  'DIARISTA', 'DAS', 'CONVENIO', 'CONTA DE LUZ', 'CONTA DE AGUA', 
  'CLARI', 'CARTAO WILLIAM', 'CARTAO FERNANDA', 'APP'
];

export const INITIAL_STATE: FinancialState = {
  cash: -300,
  emergencyFund: 2300,
  transactions: [
    {
      id: 'initial-balance-adjustment',
      date: new Date().toISOString().split('T')[0],
      type: TransactionType.EXIT,
      category: 'Saldo Anterior',
      value: 300,
      description: 'Saldo Inicial Negativo'
    }
  ],
  products: [
    { id: 'p1', name: 'Pote Alho 500g', salePrice: 26.00, profitPerUnit: 15.76 },
    { id: 'p2', name: 'Pote Alho 250g', salePrice: 15.00, profitPerUnit: 9.27 },
    { id: 'p3', name: 'Revenda', salePrice: 17.00, profitPerUnit: 8.16 },
    { id: 'p4', name: 'Revenda', salePrice: 19.50, profitPerUnit: 9.76 },
    { id: 'p5', name: 'Tempero Temperado', salePrice: 17.00, profitPerUnit: 12.65 },
    { id: 'p6', name: 'Tempero Completo', salePrice: 18.00, profitPerUnit: 14.25 },
    { id: 'p7', name: 'Tempero Bacon', salePrice: 19.00, profitPerUnit: 13.65 }
  ],
  saleLogs: [],
  debtors: [
    { id: 'd1', name: 'ALESSANDRO REVENDA', amountOwed: 390 },
    { id: 'd2', name: 'MIDIAN', amountOwed: 115 },
    { id: 'd3', name: 'DALILA TAIPAS', amountOwed: 55 }
  ]
};
