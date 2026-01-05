
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  History, 
  TrendingUp,
  Edit2,
  RefreshCcw,
  Zap,
  Wallet
} from 'lucide-react';
import { FinancialState, Transaction, TransactionType, Category, SaleLog } from './types';
import { INITIAL_STATE } from './constants';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import ProductControl from './components/ProductControl';
import DebtorsList from './components/DebtorsList';

const STORAGE_KEY = 'alho_finance_v7_clean';

const App: React.FC = () => {
  const [state, setState] = useState<FinancialState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_STATE;
      }
    }
    return INITIAL_STATE;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'products' | 'debtors'>('dashboard');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const syncCashWithHistory = useCallback(() => {
    setState(prev => {
      const total = prev.transactions.reduce((acc, t) => {
        return t.type === TransactionType.ENTRY ? acc + t.value : acc - t.value;
      }, 0);
      return { ...prev, cash: total };
    });
    alert("Caixa sincronizado com o histórico do Livro Caixa!");
  }, []);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const id = `t-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newTransaction = { ...t, id };
    
    setState(prev => ({
      ...prev,
      transactions: [newTransaction, ...prev.transactions],
      cash: t.type === TransactionType.ENTRY ? prev.cash + t.value : prev.cash - t.value
    }));
  };

  const deleteTransaction = (id: string) => {
    setState(prev => {
      const t = prev.transactions.find(trans => trans.id === id);
      if (!t) return prev;
      return {
        ...prev,
        transactions: prev.transactions.filter(trans => trans.id !== id),
        cash: t.type === TransactionType.ENTRY ? prev.cash - t.value : prev.cash + t.value
      };
    });
  };

  // ABA PRODUTOS AGORA É APENAS RELATÓRIO (NÃO MEXE NO CAIXA)
  const addSaleLog = (log: Omit<SaleLog, 'id'>) => {
    const id = `s-${Date.now()}`;
    setState(prev => ({
      ...prev,
      saleLogs: [{ ...log, id }, ...prev.saleLogs]
      // Removido: criação de transação e alteração de cash
    }));
  };

  const deleteSaleLog = (id: string) => {
    setState(prev => ({
      ...prev,
      saleLogs: prev.saleLogs.filter(l => l.id !== id)
      // Removido: deleção de transação e alteração de cash
    }));
  };

  const updateDebtor = (id: string, newAmount: number) => {
    setState(prev => {
      const debtor = prev.debtors.find(d => d.id === id);
      if (!debtor) return prev;

      const oldAmount = debtor.amountOwed;
      const difference = oldAmount - newAmount;

      if (difference === 0) return prev;

      // Movimentações de devedores ainda geram transação pois são entrada/saída real de valor
      const transaction: Transaction = {
        id: `t-debt-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: difference > 0 ? TransactionType.ENTRY : TransactionType.EXIT,
        category: difference > 0 ? 'Venda Alho' : 'ITEM PARA TEMPERO',
        value: Math.abs(difference),
        description: difference > 0 
          ? `Recebimento Fiado: ${debtor.name}` 
          : `Novo Fiado/Mercadoria: ${debtor.name}`
      };

      return {
        ...prev,
        cash: prev.cash + difference,
        transactions: [transaction, ...prev.transactions],
        debtors: prev.debtors.map(d => d.id === id ? { ...d, amountOwed: newAmount } : d)
      };
    });
  };

  const addDebtor = (name: string, amount: number) => {
    const id = `d-${Date.now()}`;
    setState(prev => ({
      ...prev,
      debtors: [...prev.debtors, { id, name, amountOwed: amount }]
    }));
  };

  const adjustCashManually = () => {
    const newVal = prompt("CONFERÊNCIA: QUAL O VALOR QUE VOCÊ TEM NO CAIXA AGORA?", state.cash.toFixed(2));
    if (newVal !== null && !isNaN(parseFloat(newVal))) {
      const target = parseFloat(newVal);
      const diff = target - state.cash;
      addTransaction({
        date: new Date().toISOString().split('T')[0],
        type: diff >= 0 ? TransactionType.ENTRY : TransactionType.EXIT,
        category: 'Saldo Anterior',
        value: Math.abs(diff),
        description: 'Ajuste de Conferência Manual'
      });
    }
  };

  const navigation = [
    { id: 'dashboard', name: 'Resumo Geral', icon: LayoutDashboard },
    { id: 'transactions', name: 'Livro Caixa', icon: History },
    { id: 'products', name: 'Lucros (Relatório)', icon: Package },
    { id: 'debtors', name: 'Devedores', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <nav className="w-full md:w-72 bg-slate-900 text-white p-5 flex flex-col shadow-2xl z-10">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/20">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic text-emerald-400">Alho & Gestão</h1>
        </div>

        <div className="flex-1 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-200 group ${
                activeTab === item.id 
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/40 translate-x-2' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={22} />
              <span className="font-bold text-sm tracking-wide">{item.name}</span>
            </button>
          ))}
          
          <button
            onClick={syncCashWithHistory}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-amber-400 hover:bg-amber-400/10 transition-all mt-8 border-2 border-dashed border-amber-400/20"
          >
            <Zap size={22} />
            <span className="font-bold text-sm tracking-wide">Recalcular Saldo</span>
          </button>
        </div>

        <div className="mt-auto pt-6 space-y-4">
          <div className="bg-slate-800/80 p-5 rounded-3xl border border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-center mb-1">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Saldo Real em Caixa</p>
              <button onClick={adjustCashManually} className="text-emerald-400 hover:scale-125 transition-transform">
                <Edit2 size={14} />
              </button>
            </div>
            <p className={`text-3xl font-black tabular-nums ${state.cash >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              R$ {state.cash.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </nav>

      <main className="flex-1 p-4 md:p-10 overflow-y-auto">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tighter">
              {navigation.find(n => n.id === activeTab)?.name}
            </h2>
            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1">
              {activeTab === 'products' ? 'Cálculo de lucros e performance (não afeta o caixa)' : 'Controle financeiro ativo'}
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-white border-2 border-slate-200 px-8 py-3 rounded-2xl text-slate-700 font-black text-xs uppercase tracking-widest hover:border-emerald-500 transition-all"
          >
            <RefreshCcw size={18} className="inline mr-2" />
            Limpar Filtros
          </button>
        </header>

        <div className="animate-in fade-in zoom-in-95 duration-500">
          {activeTab === 'dashboard' && <Dashboard state={state} />}
          {activeTab === 'transactions' && (
            <TransactionList 
              transactions={state.transactions} 
              addTransaction={addTransaction} 
              deleteTransaction={deleteTransaction}
            />
          )}
          {activeTab === 'products' && (
            <ProductControl 
              products={state.products} 
              saleLogs={state.saleLogs}
              addSaleLog={addSaleLog}
              deleteSaleLog={deleteSaleLog}
            />
          )}
          {activeTab === 'debtors' && (
            <DebtorsList 
              debtors={state.debtors} 
              updateDebtor={updateDebtor}
              addDebtor={addDebtor}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
