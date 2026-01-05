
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
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-center gap-4">
        <Info className="text-blue-500" size={24} />
        <p className="text-sm text-blue-800 font-bold">Esta aba é apenas para relatórios de lucros. Lançamentos aqui NÃO alteram seu caixa real.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-black text-slate-800 uppercase italic mb-6 flex items-center gap-2">
              <Calculator size={18} /> Novo Cálculo
            </h3>
            <form onSubmit={handleAddLog} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Produto</label>
                <select 
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Quantidade</label>
                <input 
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm"
                  required
                />
              </div>
              {selectedProduct && quantity && (
                <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-1">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Lucro Previsto</p>
                  <p className="text-xl font-black text-emerald-400 italic">R$ {(parseInt(quantity) * selectedProduct.profitPerUnit).toFixed(2)}</p>
                </div>
              )}
              <button type="submit" className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl hover:bg-emerald-700 transition-all uppercase text-xs tracking-widest">
                Gerar Relatório
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="font-black text-slate-800 uppercase italic text-sm">Histórico de Performance</h3>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase mr-2">Lucro total (7d):</span>
                <span className="text-lg font-black text-emerald-600">R$ {totalWeeklyProfit.toFixed(2)}</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">Produto</th>
                    <th className="px-6 py-4 text-center">Qtd</th>
                    <th className="px-6 py-4 text-right">Lucro</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {saleLogs.map(log => {
                    const p = products.find(prod => prod.id === log.productId);
                    return (
                      <tr key={log.id} className="text-sm hover:bg-slate-50">
                        <td className="px-6 py-4 font-bold text-slate-500">{new Date(log.date).toLocaleDateString('pt-BR')}</td>
                        <td className="px-6 py-4 font-black uppercase italic">{p?.name}</td>
                        <td className="px-6 py-4 text-center font-bold">{log.quantity}</td>
                        <td className="px-6 py-4 text-right font-black text-emerald-600 italic">R$ {log.totalProfit.toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => deleteSaleLog(log.id)} className="text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    );
                  })}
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
