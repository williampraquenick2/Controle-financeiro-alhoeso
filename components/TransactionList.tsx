
import React, { useState } from 'react';
import { Transaction, TransactionType, Category } from '../types';
import { ENTRY_CATEGORIES, EXIT_CATEGORIES } from '../constants';
import { Plus, Calendar, Tag, Trash2, Filter, X } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
}

const TransactionList: React.FC<Props> = ({ transactions, addTransaction, deleteTransaction }) => {
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState<'ALL' | TransactionType>('ALL');
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<TransactionType>(TransactionType.ENTRY);
  const [category, setCategory] = useState<string>(ENTRY_CATEGORIES[0]);
  const [value, setValue] = useState<string>('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value || parseFloat(value) <= 0) return;
    
    addTransaction({
      date,
      type,
      category: category as Category,
      value: parseFloat(value),
      description
    });
    
    setValue('');
    setDescription('');
    setShowForm(false);
  };

  const filtered = transactions.filter(t => 
    filterType === 'ALL' || t.type === filterType
  );

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
          <button 
            onClick={() => setFilterType('ALL')}
            className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filterType === 'ALL' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-800'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilterType(TransactionType.ENTRY)}
            className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filterType === TransactionType.ENTRY ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-slate-400 hover:text-slate-800'}`}
          >
            Entradas
          </button>
          <button 
            onClick={() => setFilterType(TransactionType.EXIT)}
            className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${filterType === TransactionType.EXIT ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'text-slate-400 hover:text-slate-800'}`}
          >
            Saídas
          </button>
        </div>

        <button 
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center gap-3 px-8 py-4 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] transition-all shadow-xl active:scale-95 ${showForm ? 'bg-rose-500 text-white' : 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700'}`}
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? 'Fechar Painel' : 'Novo Lançamento'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-indigo-100 animate-in fade-in slide-in-from-top-6 duration-500">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Data de Lançamento</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Modalidade</label>
              <select 
                value={type}
                onChange={(e) => {
                  const newType = e.target.value as TransactionType;
                  setType(newType);
                  setCategory(newType === TransactionType.ENTRY ? ENTRY_CATEGORIES[0] : EXIT_CATEGORIES[0]);
                }}
                className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
              >
                <option value={TransactionType.ENTRY}>Entrada (Crédito)</option>
                <option value={TransactionType.EXIT}>Saída (Débito)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Categoria de Fluxo</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold text-sm"
              >
                {(type === TransactionType.ENTRY ? ENTRY_CATEGORIES : EXIT_CATEGORIES).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Valor da Operação (R$)</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="0,00"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-black text-lg"
                required
              />
            </div>
            <div className="lg:col-span-3 space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Detalhes Adicionais (Memo)</label>
              <input 
                type="text" 
                placeholder="Identifique aqui o motivo ou cliente..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
              />
            </div>
            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 uppercase text-xs tracking-widest active:scale-95"
              >
                Efetivar Lançamento
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cronologia</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Segmento</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Descrição da Movimentação</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Montante</th>
                <th className="px-8 py-6 w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-30">
                      <Filter size={64} />
                      <p className="font-black uppercase text-sm tracking-widest">Nenhum registro encontrado</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl shadow-sm ${t.type === TransactionType.ENTRY ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          <Calendar size={18} />
                        </div>
                        <span className="text-sm font-bold text-slate-500 tracking-tight">{new Date(t.date).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-3 py-1.5 rounded-lg text-slate-600 border border-slate-200/50">{t.category}</span>
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-slate-800 uppercase italic tracking-tight truncate max-w-xs">{t.description || 'S/ DESCRIÇÃO'}</td>
                    <td className={`px-8 py-6 text-right font-black tabular-nums text-lg ${t.type === TransactionType.ENTRY ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {t.type === TransactionType.ENTRY ? '+' : '-'} R$ {t.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button 
                        onClick={() => deleteTransaction(t.id)}
                        className="text-slate-300 hover:text-rose-500 p-2 rounded-lg hover:bg-rose-50 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionList;
