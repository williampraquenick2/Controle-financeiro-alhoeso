
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, 
  PieChart, Pie, Legend, AreaChart, Area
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

  return (
    <div className="space-y-8">
      {/* Cards de Resumo Estilo Original */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-emerald-100 p-2 rounded-xl text-emerald-600"><Wallet size={20}/></div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saldo em Caixa</p>
          <p className={`text-2xl font-black italic tracking-tighter ${state.cash >= 0 ? 'text-slate-800' : 'text-rose-600'}`}>
            R$ {state.cash.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600"><Users size={20}/></div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total a Receber</p>
          <p className="text-2xl font-black italic tracking-tighter text-slate-800">
            R$ {totalReceivables.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-amber-100 p-2 rounded-xl text-amber-600"><TrendingUp size={20}/></div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lucro Estimado</p>
          <p className="text-2xl font-black italic tracking-tighter text-slate-800">
            R$ {totalProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-100 p-2 rounded-xl text-purple-600"><PiggyBank size={20}/></div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reserva</p>
          <p className="text-2xl font-black italic tracking-tighter text-slate-800">
            R$ {state.emergencyFund.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Gráfico Simples */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h4 className="font-black text-slate-800 uppercase italic mb-8">Movimentação Semanal</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={last7DaysData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" hide />
              <Tooltip />
              <Area type="monotone" dataKey="income" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={3} />
              <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="#ef4444" fillOpacity={0.05} strokeWidth={3} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
