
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

const STORAGE_KEY = 'alho_finance_v9_stable';

const App: React.FC = () => {
  const [state, setState] = useState<FinancialState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STATE;
    } catch (e) {
      return INITIAL_STATE;
    }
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
    alert("Caixa sincronizado com o histórico!");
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

  const addSaleLog = (log: Omit<SaleLog, 'id'>) => {
    const id = `s-${Date.now()}`;
    setState(prev => ({
      ...prev,
      saleLogs: [{ ...log, id }, ...prev.saleLogs]
    }));
  };

  const deleteSaleLog = (id: string) => {
    setState(prev => ({
      ...prev,
      saleLogs: prev.saleLogs.filter(l => l.id !== id)
    }));
  };

  const updateDebtor = (id: string, newAmount: number) => {
    setState(prev => {
      const debtor = prev.debtors.find(d => d.id === id);
      if (!debtor) return prev;

      const oldAmount = debtor.amountOwed;
      const difference = oldAmount - newAmount;

      if (difference === 0) return prev;

      const transaction: Transaction = {
        id: `t-debt-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: difference > 0 ? TransactionType.ENTRY : TransactionType.EXIT,
        category: difference > 0 ? 'Venda Alho' : 'ITEM PARA TEMPERO',
        value: Math.abs(difference),
        description: difference > 0 
          ? `Recebimento Fiado: ${debtor.name}` 
          : `Novo Fiado: ${debtor.name}`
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
    const newVal = prompt("CONFERÊNCIA: QUAL VALOR EM MÃOS?", state.cash.toFixed(2));
    if (newVal !== null && !isNaN(parseFloat(newVal))) {
      const target = parseFloat(newVal);
      const diff = target - state.cash;
      addTransaction({
        date: new Date().toISOString().split('T')[0],
        type: diff >= 0 ? TransactionType.ENTRY : TransactionType.EXIT,
        category: 'Saldo Anterior',
        value: Math.abs(diff),
        description: 'Ajuste Manual'
      });
    }
  };

  const navigation = [
    { id: 'dashboard', name: 'Painel Geral', icon: LayoutDashboard },
    { id: 'transactions', name: 'Livro Caixa', icon: History },
    { id: 'products', name: 'Produtos e Lucro', icon: Package },
    { id: 'debtors', name: 'Devedores (Fiado)', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar - Estilo Original */}
      <nav className="w-full md:w-72 bg-slate-900 text-white p-6 flex flex-col shadow-xl z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-emerald-500 p-2 rounded-xl">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-black uppercase italic text-emerald-400 tracking-tighter">ALHO E SÓ</h1>
        </div>

        <div className="flex-1 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${
                activeTab === item.id 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-bold text-sm">{item.name}</span>
            </button>
          ))}
          
          <button
            onClick={syncCashWithHistory}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-amber-400 hover:bg-amber-400/10 transition-all mt-8 border-2 border-dashed border-amber-400/20"
          >
            <Zap size={20} />
            <span className="font-bold text-sm">Sincronizar Caixa</span>
          </button>
        </div>

        <div className="mt-auto pt-6">
          <div className="bg-slate-800/80 p-5 rounded-3xl border border-white/5">
            <div className="flex justify-between items-center mb-1">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Caixa Atual</p>
              <button onClick={adjustCashManually} className="text-emerald-400 hover:scale-110 transition-transform">
                <Edit2 size={14} />
              </button>
            </div>
            <p className={`text-2xl font-black tabular-nums ${state.cash >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              R$ {state.cash.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter italic">
              {navigation.find(n => n.id === activeTab)?.name}
            </h2>
            <div className="w-12 h-1 bg-emerald-500 mt-1 rounded-full"></div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="hidden md:flex items-center gap-2 bg-white border border-slate-200 px-6 py-2.5 rounded-xl text-slate-600 font-bold text-xs uppercase hover:border-emerald-500 transition-all"
          >
            <RefreshCcw size={16} />
            Recarregar
          </button>
        </header>

        <div className="animate-in fade-in duration-300">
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
