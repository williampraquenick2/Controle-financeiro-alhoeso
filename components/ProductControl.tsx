
import React, { useState, useMemo } from 'react';
import { Product, SaleLog } from '../types';
import { Package, Calculator, TrendingUp, ClipboardList, Trash2, Info } from 'lucide-react';

interface Props {
  products: Product[];
  saleLogs: SaleLog[];
  addSaleLog: (log: Omit<SaleLog, 'id'>) => void;
  deleteSaleLog: (id: string) => void;
}

const ProductControl: React.FC<Props> = ({ products, saleLogs, addSaleLog, deleteSaleLog }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [quantity, setQuantity] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !quantity || parseInt(quantity) <= 0) return;

    const qtyNum = parseInt(quantity);
    addSaleLog({
      date,
      productId: selectedProduct.id,
      quantity: qtyNum,
      totalProfit: qtyNum * selectedProduct.profitPerUnit,
      totalValue: qtyNum * selectedProduct.salePrice
    });

    setQuantity('');
  };

  const totalWeeklyProfit = useMemo(() => {
    const last7 = new Date();
    last7.setDate(last7.getDate() - 7);
    return saleLogs
      .filter(log => new Date(log.date) >= last7)
      .reduce((sum, log) => sum + log.totalProfit, 0);
  }, [saleLogs]);

  return (
    <div className="space-y-8">
      {/* ALERTA DE INFORMAÇÃO */}
      <div className="bg-blue-600 text-white p-4 rounded-2xl flex items-center gap-4 shadow-lg shadow-blue-200">
        <div className="bg-white/20 p-2 rounded-lg"><Info size={24}/></div>
        <div>
          <p className="font-black uppercase text-xs tracking-widest">Atenção: Aba de Relatório</p>
          <p className="text-sm font-medium opacity-90">Os lançamentos feitos aqui servem para calcular seu lucro. Para atualizar seu saldo real, use a aba "Livro Caixa".</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-emerald-500 p-3 rounded-2xl text-white"><Calculator size={20}/></div>
              <h3 className="font-black text-slate-800 uppercase italic">Cálculo de Ganhos</h3>
            </div>

            <form onSubmit={handleAddLog} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Selecione o Produto</label>
                <select 
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full border-2 border-slate-50 bg-slate-50/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 font-bold"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Quantas unidades?</label>
                <input 
                  type="number"
                  placeholder="Ex: 100"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full border-2 border-slate-50 bg-slate-50/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 font-bold"
                  required
                />
              </div>

              {selectedProduct && quantity && (
                <div className="p-5 bg-slate-900 rounded-3xl text-white space-y-3 shadow-2xl">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-[10px] font-black uppercase text-slate-400">Total Bruto</span>
                    <span className="font-black italic">R$ {(parseInt(quantity) * selectedProduct.salePrice).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-emerald-400">Lucro Líquido</span>
                    <span className="text-xl font-black text-emerald-400 italic">R$ {(parseInt(quantity) * selectedProduct.profitPerUnit).toFixed(2)}</span>
                  </div>
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 uppercase text-xs tracking-widest active:scale-95"
              >
                Gerar Relatório
              </button>
            </form>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
            <TrendingUp className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10" />
            <h4 className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-2">Performance Semanal</h4>
            <p className="text-4xl font-black italic">R$ {totalWeeklyProfit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            <p className="mt-4 text-[10px] text-indigo-200 font-bold leading-relaxed">Este valor representa a soma dos lucros unitários das vendas lançadas nesta aba.</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-slate-100 p-3 rounded-2xl text-slate-600"><ClipboardList size={24}/></div>
              <h3 className="font-black text-slate-800 uppercase italic text-2xl">Histórico de Performance</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <th className="pb-6 px-2">Data</th>
                    <th className="pb-6 px-2">Produto</th>
                    <th className="pb-6 px-2 text-center">Qtd</th>
                    <th className="pb-6 px-2 text-right">Total</th>
                    <th className="pb-6 px-2 text-right">Lucro Real</th>
                    <th className="pb-6 px-2 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {saleLogs.length === 0 ? (
                    <tr><td colSpan={6} className="py-20 text-center text-slate-400 font-bold italic uppercase text-xs tracking-widest">Nenhum cálculo realizado ainda.</td></tr>
                  ) : (
                    saleLogs.map(log => {
                      const p = products.find(prod => prod.id === log.productId);
                      return (
                        <tr key={log.id} className="text-sm hover:bg-slate-50 transition-colors group">
                          <td className="py-5 px-2 font-bold text-slate-500">{new Date(log.date).toLocaleDateString('pt-BR')}</td>
                          <td className="py-5 px-2 font-black text-slate-800 uppercase italic">{p?.name}</td>
                          <td className="py-5 px-2 text-center font-black bg-slate-50 rounded-xl">{log.quantity}</td>
                          <td className="py-5 px-2 text-right text-slate-400 font-bold">R$ {log.totalValue.toFixed(2)}</td>
                          <td className="py-5 px-2 text-right font-black text-emerald-600 italic text-lg">R$ {log.totalProfit.toFixed(2)}</td>
                          <td className="py-5 px-2 text-right">
                            <button 
                              onClick={() => deleteSaleLog(log.id)}
                              className="text-slate-300 hover:text-rose-500 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductControl;
