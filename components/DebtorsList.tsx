
import React, { useState } from 'react';
import { Debtor } from '../types';
import { UserPlus, Wallet, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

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
    addDebtor(newName, parseFloat(newAmount));
    setNewName('');
    setNewAmount('');
  };

  const handleUpdate = (id: string) => {
    updateDebtor(id, parseFloat(editValue));
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-black text-slate-800 uppercase italic mb-6 flex items-center gap-2">
            <UserPlus size={18} /> Novo Devedor
          </h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Nome</label>
              <input 
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Valor inicial</label>
              <input 
                type="number"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm"
                required
              />
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-blue-600 transition-all uppercase text-xs tracking-widest">
              Cadastrar
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-black text-slate-800 uppercase italic text-sm">Lista de Fiados ativos</h3>
          </div>
          <div className="divide-y divide-slate-50">
            {debtors.map((debtor) => (
              <div key={debtor.id} className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-400">
                    {debtor.name.charAt(0)}
                  </div>
                  <span className="font-black text-slate-800 uppercase italic">{debtor.name}</span>
                </div>

                <div className="flex items-center gap-6">
                  {editingId === debtor.id ? (
                    <div className="flex items-center gap-2">
                      <input 
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-24 bg-white border-2 border-blue-500 rounded-lg px-2 py-1 font-bold text-sm"
                        autoFocus
                      />
                      <button onClick={() => handleUpdate(debtor.id)} className="bg-blue-600 text-white p-2 rounded-lg"><ArrowRight size={16} /></button>
                    </div>
                  ) : (
                    <div className="text-right">
                      <p className="text-lg font-black text-slate-900 italic">R$ {debtor.amountOwed.toFixed(2)}</p>
                      <button 
                        onClick={() => {
                          setEditingId(debtor.id);
                          setEditValue(debtor.amountOwed.toString());
                        }}
                        className="text-[10px] text-blue-500 font-bold uppercase hover:underline"
                      >
                        Atualizar valor
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebtorsList;
