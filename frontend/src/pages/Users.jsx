import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await api.get('/users');
    setUsers(res.data);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/users', form);
      setForm({ name: '', email: '', password: '' });
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao criar usuário');
    }
    setLoading(false);
  }

  async function handleRemove(id) {
    if (!confirm('Remover este usuário?')) return;
    try {
      await api.delete(`/users/${id}`);
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao remover usuário');
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Gestão de Acessos</h1>
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input required placeholder="Nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <input required type="email" placeholder="E-mail" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <input required type="password" placeholder="Senha" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <button type="submit" disabled={loading} className="md:col-span-3 bg-yellow-500 hover:bg-yellow-400 text-zinc-900 font-bold py-2 rounded-lg transition">
          {loading ? 'Salvando...' : 'Criar Usuário'}
        </button>
      </form>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-400">
            <tr>
              <th className="px-4 py-3 text-left">Nome</th>
              <th className="px-4 py-3 text-left">E-mail</th>
              <th className="px-4 py-3 text-left">Criado em</th>
              <th className="px-4 py-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t border-zinc-800 text-white">
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{new Date(u.createdAt).toLocaleDateString('pt-BR')}</td>
                <td className="px-4 py-3">
                  <button onClick={() => handleRemove(u.id)} className="text-xs bg-red-900 hover:bg-red-800 text-red-200 px-2 py-1 rounded">Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
