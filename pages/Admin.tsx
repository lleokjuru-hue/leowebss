import React, { useState } from 'react';
import { Product } from '../types';

interface AdminProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
}

const Admin: React.FC<AdminProps> = ({ products, onUpdateProduct, onAddProduct }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setEditForm(p);
  };

  const handleSave = () => {
    if (editingId) {
      onUpdateProduct(editForm as Product);
      setEditingId(null);
    }
  };

  return (
    <div className="pt-40 pb-40 px-8 max-w-7xl mx-auto bg-black text-white min-h-screen">
      <div className="flex justify-between items-baseline mb-20 border-b border-white/5 pb-10">
        <h1 className="text-4xl font-black tracking-tighter uppercase">Painel de Controle ZIDON</h1>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-20">Acesso Restrito // Protocolo Alpha</span>
      </div>

      <div className="grid gap-8">
        {products.map(p => (
          <div key={p.id} className="p-8 border border-white/5 bg-zinc-950/50 flex flex-col md:flex-row justify-between gap-8">
            {editingId === p.id ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-40">Nome</label>
                  <input 
                    value={editForm.nome} 
                    onChange={e => setEditForm({...editForm, nome: e.target.value})}
                    className="w-full bg-black border border-white/10 p-3 text-xs uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-40">Preço</label>
                  <input 
                    type="number"
                    value={editForm.preco} 
                    onChange={e => setEditForm({...editForm, preco: Number(e.target.value)})}
                    className="w-full bg-black border border-white/10 p-3 text-xs uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-40">Estoque</label>
                  <input 
                    type="number"
                    value={editForm.estoque} 
                    onChange={e => setEditForm({...editForm, estoque: Number(e.target.value)})}
                    className="w-full bg-black border border-white/10 p-3 text-xs uppercase"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="text-[8px] uppercase opacity-40">Exclusivo</label>
                  <input 
                    type="checkbox"
                    checked={editForm.exclusivo} 
                    onChange={e => setEditForm({...editForm, exclusivo: e.target.checked})}
                    className="w-6 h-6 bg-black border border-white/10"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleSave} className="bg-gold text-black px-8 py-2 text-[10px] font-black uppercase">Salvar</button>
                  <button onClick={() => setEditingId(null)} className="border border-white/10 px-8 py-2 text-[10px] font-black uppercase">Cancelar</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex gap-8 items-center">
                  <div className="w-16 h-20 bg-black border border-white/5 overflow-hidden">
                    <img src={p.imagens[0]} className="w-full h-full object-cover grayscale" alt={p.nome} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase">{p.nome}</h3>
                    <p className="text-[9px] tracking-widest opacity-40">REF: {p.id} | {p.categoria}</p>
                  </div>
                </div>
                <div className="flex items-center gap-12">
                  <div className="text-center">
                    <span className="block text-[8px] uppercase opacity-40 mb-1">Preço</span>
                    <span className="text-xs font-bold text-gold">R$ {p.preco.toLocaleString()}</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-[8px] uppercase opacity-40 mb-1">Estoque</span>
                    <span className={`text-xs font-bold ${p.estoque < 3 ? 'text-red-500' : 'text-white'}`}>{p.estoque} UN</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-[8px] uppercase opacity-40 mb-1">Status</span>
                    <span className="text-[8px] font-black uppercase px-2 py-1 border border-white/10">{p.exclusivo ? 'Exclusivo' : 'Normal'}</span>
                  </div>
                  <button onClick={() => handleEdit(p)} className="text-[10px] font-black uppercase border-b border-gold pb-1 hover:text-gold transition-colors">Editar</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
