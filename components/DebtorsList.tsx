
import React, { useState } from 'react';
import { Debtor } from '../types';
import { UserPlus, Wallet, ArrowRight, CheckCircle2, AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
  debtors: Debtor[];
  updateDebtor: (id: string, amount: number) => void;
  addDebtor: (name: string, amount: number) => void;
}

const DebtorsList: React.FC<Props> = ({ debtors, updateDebtor, addDebtor }) => {
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newAmount) return;
    const val = parseFloat(newAmount);
    if (val < 0) return alert("A dívida não pode ser negativa!");
    addDebtor(newName, val);
    setNewName('');
    setNewAmount('');
  };

  const handleUpdate = (id: string) => {
    const val = parseFloat(editValue);
    if (isNaN(val) || val < 0) return alert("Valor inválido.");
    
    updateDebtor(id, val);
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-1">
        <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200"><UserPlus size={24}/></div>
            <h3 className="font-black text-slate-800 uppercase tracking-tighter text-lg italic">Novo Registro</h3>
          </div>
          <form onSubmit={handleAdd} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cliente / Vendedor</label>
              <input 
                type="text"
                placeholder="Ex: Alessandro Revenda"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full border-2 border-slate-50 bg-slate-50/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Valor Inicial (R$)</label>
              <input 
                type="number"
                step="0.01"
                min="0"
                placeholder="0,00"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="w-full border-2 border-slate-50 bg-slate-50/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95 uppercase text-xs tracking-widest"
            >
              Registrar no Sistema
            </button>
          </form>

          <div className="mt-10 p-6 bg-amber-50 rounded-3xl border border-amber-100/50 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-amber-600">
              <AlertCircle size={20} />
              <p className="text-xs font-black uppercase tracking-tight">Como funciona o caixa?</p>
            </div>
            <ul className="text-[11px] text-amber-800 font-bold space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <TrendingUp size={14} className="text-emerald-600 shrink-0" />
                <span>Se você <b>DIMINUIR</b> a dívida, o sistema entende que ele te pagou e <b>AUMENTA</b> seu caixa.</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingDown size={14} className="text-rose-600 shrink-0" />
                <span>Se você <b>AUMENTAR</b> a dívida, o sistema entende que saiu mercadoria e <b>DIMINUI</b> seu caixa.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-black text-slate-800 uppercase tracking-tighter text-2xl italic flex items-center gap-4">
              Livro de Pendências
              <span className="bg-slate-100 text-slate-500 px-4 py-1.5 rounded-full text-xs font-black not-italic">{debtors.length}</span>
            </h3>
          </div>

          <div className="space-y-6">
            {debtors.length === 0 ? (
              <div className="py-24 text-center">
                <div className="bg-emerald-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-emerald-500 border-2 border-emerald-100 animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <p className="text-slate-400 font-black uppercase text-sm tracking-widest">Ninguém deve nada! Sucesso total.</p>
              </div>
            ) : (
              debtors.map((debtor) => (
                <div key={debtor.id} className="group p-6 border-2 border-slate-50 rounded-3xl bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-300">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg group-hover:bg-blue-600 transition-colors duration-300">
                      {debtor.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-slate-800 text-xl tracking-tight">{debtor.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Venda a Prazo</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                    {editingId === debtor.id ? (
                      <div className="flex items-center gap-3 w-full animate-in zoom-in-95 duration-200">
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-black text-slate-300">R$</span>
                          <input 
                            type="number"
                            min="0"
                            step="0.01"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-40 border-2 border-blue-500 bg-white rounded-2xl pl-10 pr-4 py-4 text-lg font-black text-slate-800 focus:outline-none shadow-2xl shadow-blue-100"
                            placeholder="Novo Valor"
                            autoFocus
                          />
                        </div>
                        <button 
                          onClick={() => handleUpdate(debtor.id)}
                          className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-200 active:scale-90 transition-all"
                        >
                          <ArrowRight size={24} />
                        </button>
                      </div>
                    ) : (
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-black uppercase mb-1 tracking-widest">Saldo Devedor Atual</p>
                        <p className="text-2xl font-black text-slate-900 tabular-nums tracking-tight">R$ {debtor.amountOwed.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <button 
                          onClick={() => {
                            setEditingId(debtor.id);
                            setEditValue(debtor.amountOwed.toString());
                          }}
                          className="text-[10px] bg-slate-50 text-slate-400 font-black uppercase tracking-widest px-5 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-all mt-2 border border-slate-100"
                        >
                          Lançar Movimento
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebtorsList;
