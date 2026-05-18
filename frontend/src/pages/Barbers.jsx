import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Barbers() {
  const [barbers, setBarbers] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', services: [] });
  const [loading, setLoading] = useState(false);

  async function load() {
    const [b, s] = await Promise.all([api.get('/barbers'), api.get('/services')]);
    setBarbers(b.data);
    setServices(s.data);
  }

  useEffect(() => { load(); }, []);

  function toggleService(serviceId) {
    setForm(f => {
      const exists = f.services.find(s => s.serviceId === serviceId);
      if (exists) return { ...f, services: f.services.filter(s => s.serviceId !== serviceId) };
      return { ...f, services: [...f.services, { serviceId, price: '' }] };
    });
  }

  function setPrice(serviceId, price) {
    setForm(f => ({ ...f, services: f.services.map(s => s.serviceId === serviceId ? { ...s, price } : s) }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/barbers', form);
      setForm({ name: '', phone: '', services: [] });
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao cadastrar barbeiro');
    }
    setLoading(false);
  }

  async function handleRemove(id) {
    if (!confirm('Desativar este barbeiro?')) return;
    await api.delete(`/barbers/${id}`);
    await load();
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Equipe e Preços</h1>
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input required placeholder="Nome do barbeiro" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
          <input placeholder="Telefone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        </div>
        <p className="text-zinc-400 text-sm mb-2">Serviços e preços:</p>
        <div className="flex flex-wrap gap-3 mb-4">
          {services.map(s => {
            const selected = form.services.find(fs => fs.serviceId === s.id);
            return (
              <div key={s.id} className="flex items-center gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={!!selected} onChange={() => toggleService(s.id)} className="accent-yellow-500" />
                  <span className="text-white text-sm">{s.name}</span>
                </label>
                {selected && (
                  <input type="number" placeholder="R$" value={selected.price} onChange={e => setPrice(s.id, e.target.value)} className="bg-zinc-800 text-white px-2 py-1 rounded border border-zinc-700 w-20 text-sm" />
                )}
              </div>
            );
          })}
        </div>
        <button type="submit" disabled={loading} className="bg-yellow-500 hover:bg-yellow-400 text-zinc-900 font-bold py-2 px-6 rounded-lg transition">
          {loading ? 'Salvando...' : 'Cadastrar Barbeiro'}
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {barbers.map(b => (
          <div key={b.id} className={`bg-zinc-900 border rounded-xl p-5 ${b.active ? 'border-zinc-800' : 'border-zinc-700 opacity-50'}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-white">{b.name}</h3>
                {b.phone && <p className="text-zinc-400 text-sm">{b.phone}</p>}
                <span className={`text-xs ${b.active ? 'text-green-400' : 'text-red-400'}`}>{b.active ? 'Ativo' : 'Inativo'}</span>
              </div>
              {b.active && <button onClick={() => handleRemove(b.id)} className="text-xs bg-red-900 hover:bg-red-800 text-red-200 px-2 py-1 rounded">Desativar</button>}
            </div>
            <div className="flex flex-wrap gap-2">
              {b.services?.map(bs => (
                <span key={bs.id} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">
                  {bs.service?.name} — R$ {Number(bs.price).toFixed(2)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
