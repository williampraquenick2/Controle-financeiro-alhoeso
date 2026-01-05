
import React, { useState } from 'react';
import { Transaction, TransactionType, Category } from '../types';
import { ENTRY_CATEGORIES, EXIT_CATEGORIES } from '../constants';
import { Plus, Calendar, Tag, Trash2 } from 'lucide-react';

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
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="flex gap-2 p-1 bg-white rounded-lg border border-slate-200 shadow-sm">
          <button 
            onClick={() => setFilterType('ALL')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filterType === 'ALL' ? 'bg-slate-100 text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilterType(TransactionType.ENTRY)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filterType === TransactionType.ENTRY ? 'bg-emerald-100 text-emerald-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Entradas
          </button>
          <button 
            onClick={() => setFilterType(TransactionType.EXIT)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filterType === TransactionType.EXIT ? 'bg-rose-100 text-rose-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Saídas
          </button>
        </div>

        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-slate-900 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-all shadow-md active:scale-95"
        >
          <Plus size={20} />
          Nova Transação
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Data</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tipo</label>
              <select 
                value={type}
                onChange={(e) => {
                  const newType = e.target.value as TransactionType;
                  setType(newType);
                  setCategory(newType === TransactionType.ENTRY ? ENTRY_CATEGORIES[0] : EXIT_CATEGORIES[0]);
                }}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value={TransactionType.ENTRY}>Entrada</option>
                <option value={TransactionType.EXIT}>Saída</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Categoria</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                {(type === TransactionType.ENTRY ? ENTRY_CATEGORIES : EXIT_CATEGORIES).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Valor (R$)</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="0,00"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                required
              />
            </div>
            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-md"
              >
                Salvar
              </button>
            </div>
            <div className="md:col-span-3 lg:col-span-5">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Descrição</label>
              <input 
                type="text" 
                placeholder="Ex: Venda de alho para feira"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Categoria</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Descrição</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Valor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    Nenhuma transação encontrada.
                  </td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${t.type === TransactionType.ENTRY ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          <Calendar size={16} />
                        </div>
                        <span className="text-sm text-slate-600">{new Date(t.date).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Tag size={14} className="text-slate-400" />
                        <span className="text-sm font-medium text-slate-800">{t.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 truncate max-w-xs">{t.description || '-'}</td>
                    <td className={`px-6 py-4 text-sm font-bold text-right ${t.type === TransactionType.ENTRY ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {t.type === TransactionType.ENTRY ? '+' : '-'} R$ {t.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => deleteTransaction(t.id)}
                        className="text-slate-300 hover:text-rose-500 transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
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
