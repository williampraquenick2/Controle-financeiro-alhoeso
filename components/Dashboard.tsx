
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, 
  PieChart, Pie, Legend
} from 'recharts';
import { FinancialState, TransactionType } from '../types';
import { Wallet, TrendingUp, TrendingDown, Users, PiggyBank } from 'lucide-react';

interface Props {
  state: FinancialState;
}

const Dashboard: React.FC<Props> = ({ state }) => {
  const totalReceivables = useMemo(() => 
    state.debtors.reduce((acc, d) => acc + d.amountOwed, 0), [state.debtors]
  );

  const totalProfit = useMemo(() => 
    state.saleLogs.reduce((acc, log) => acc + log.totalProfit, 0), [state.saleLogs]
  );

  const monthSummary = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return state.transactions
      .filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((acc, t) => {
        if (t.type === TransactionType.ENTRY) acc.income += t.value;
        else acc.expense += t.value;
        return acc;
      }, { income: 0, expense: 0 });
  }, [state.transactions]);

  const last7DaysData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      const dayTransactions = state.transactions.filter(t => t.date === dateStr);
      const income = dayTransactions.filter(t => t.type === TransactionType.ENTRY).reduce((s, t) => s + t.value, 0);
      const expense = dayTransactions.filter(t => t.type === TransactionType.EXIT).reduce((s, t) => s + t.value, 0);
      
      data.push({
        name: d.toLocaleDateString('pt-BR', { weekday: 'short' }),
        income,
        expense
      });
    }
    return data;
  }, [state.transactions]);

  const categoryData = useMemo(() => {
    const cats: Record<string, number> = {};
    state.transactions
      .filter(t => t.type === TransactionType.EXIT)
      .forEach(t => {
        cats[t.category] = (cats[t.category] || 0) + t.value;
      });
    
    return Object.entries(cats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [state.transactions]);

  const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600"><Wallet size={24}/></div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">Saldo</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Caixa</h3>
          <p className={`text-2xl font-bold mt-1 ${state.cash >= 0 ? 'text-slate-800' : 'text-rose-600'}`}>
            R$ {state.cash.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Users size={24}/></div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Ativo</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">A Receber</h3>
          <p className="text-2xl font-bold text-slate-800 mt-1">
            R$ {totalReceivables.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><TrendingUp size={24}/></div>
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Meta</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Lucro Acumulado</h3>
          <p className="text-2xl font-bold text-slate-800 mt-1">
            R$ {totalProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-sky-50 p-2 rounded-lg text-sky-600"><PiggyBank size={24}/></div>
            <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2 py-1 rounded-full">Seguro</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Emergência</h3>
          <p className="text-2xl font-bold text-slate-800 mt-1">
            R$ {state.emergencyFund.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-6">Movimentação (Últimos 7 dias)</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last7DaysData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="income" name="Entrada" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="Saída" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-6">Maiores Despesas</h4>
          <div className="h-64 flex flex-col md:flex-row items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Detail Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-emerald-500 p-6 rounded-2xl text-white">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <TrendingUp size={18} />
            <span className="text-sm font-medium uppercase tracking-wider">Entradas do Mês</span>
          </div>
          <p className="text-3xl font-bold">R$ {monthSummary.income.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="bg-rose-500 p-6 rounded-2xl text-white">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <TrendingDown size={18} />
            <span className="text-sm font-medium uppercase tracking-wider">Saídas do Mês</span>
          </div>
          <p className="text-3xl font-bold">R$ {monthSummary.expense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
