import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Services() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', duration: '' });
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await api.get('/services');
    setServices(res.data);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/services', form);
      setForm({ name: '', duration: '' });
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao criar serviço');
    }
    setLoading(false);
  }

  async function handleRemove(id) {
    if (!confirm('Remover este serviço?')) return;
    try {
      await api.delete(`/services/${id}`);
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao remover serviço');
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Serviços Base</h1>
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8 flex flex-wrap gap-4 items-end">
        <div className="flex flex-col gap-1">
          <label className="text-zinc-400 text-sm">Nome do serviço</label>
          <input required placeholder="Ex: Corte de cabelo" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700 w-64" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-zinc-400 text-sm">Duração (minutos)</label>
          <input required type="number" min="1" placeholder="Ex: 30" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700 w-32" />
        </div>
        <button type="submit" disabled={loading} className="bg-yellow-500 hover:bg-yellow-400 text-zinc-900 font-bold py-2 px-6 rounded-lg transition">
          {loading ? 'Salvando...' : 'Adicionar'}
        </button>
      </form>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-400">
            <tr>
              <th className="px-4 py-3 text-left">Serviço</th>
              <th className="px-4 py-3 text-left">Duração</th>
              <th className="px-4 py-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id} className="border-t border-zinc-800 text-white">
                <td className="px-4 py-3">{s.name}</td>
                <td className="px-4 py-3">{s.duration} min</td>
                <td className="px-4 py-3">
                  <button onClick={() => handleRemove(s.id)} className="text-xs bg-red-900 hover:bg-red-800 text-red-200 px-2 py-1 rounded">Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
