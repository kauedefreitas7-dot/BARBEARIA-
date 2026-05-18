import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ clientName: '', clientPhone: '', appointmentDate: '', appointmentTime: '', barberId: '', serviceId: '', notes: '' });
  const [loading, setLoading] = useState(false);

  async function load() {
    const [a, b, s] = await Promise.all([api.get('/appointments'), api.get('/barbers'), api.get('/services')]);
    setAppointments(a.data);
    setBarbers(b.data.filter(b => b.active));
    setServices(s.data);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/appointments', form);
      setForm({ clientName: '', clientPhone: '', appointmentDate: '', appointmentTime: '', barberId: '', serviceId: '', notes: '' });
      await load();
    } catch (err) {
      alert(err.response?.data?.error || 'Erro ao criar agendamento');
    }
    setLoading(false);
  }

  async function handleStatus(id, status) {
    await api.put(`/appointments/${id}`, { status });
    await load();
  }

  const statusLabel = { scheduled: 'Agendado', completed: 'Concluído', cancelled: 'Cancelado' };
  const statusColor = { scheduled: 'text-yellow-400', completed: 'text-green-400', cancelled: 'text-red-400' };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Agendamentos</h1>
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required placeholder="Nome do cliente" value={form.clientName} onChange={e => setForm({...form, clientName: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <input required placeholder="Telefone" value={form.clientPhone} onChange={e => setForm({...form, clientPhone: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <input required type="date" value={form.appointmentDate} onChange={e => setForm({...form, appointmentDate: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <input required type="time" value={form.appointmentTime} onChange={e => setForm({...form, appointmentTime: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700" />
        <select required value={form.barberId} onChange={e => setForm({...form, barberId: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700">
          <option value="">Selecione o barbeiro</option>
          {barbers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <select required value={form.serviceId} onChange={e => setForm({...form, serviceId: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700">
          <option value="">Selecione o serviço</option>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input placeholder="Observações" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700 md:col-span-2" />
        <button type="submit" disabled={loading} className="md:col-span-2 bg-yellow-500 hover:bg-yellow-400 text-zinc-900 font-bold py-2 rounded-lg transition">
          {loading ? 'Salvando...' : 'Agendar'}
        </button>
      </form>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-400">
            <tr>
              <th className="px-4 py-3 text-left">Cliente</th>
              <th className="px-4 py-3 text-left">Data</th>
              <th className="px-4 py-3 text-left">Hora</th>
              <th className="px-4 py-3 text-left">Barbeiro</th>
              <th className="px-4 py-3 text-left">Serviço</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a.id} className="border-t border-zinc-800 text-white">
                <td className="px-4 py-3">{a.clientName}</td>
                <td className="px-4 py-3">{a.appointmentDate}</td>
                <td className="px-4 py-3">{a.appointmentTime}</td>
                <td className="px-4 py-3">{a.barber?.name}</td>
                <td className="px-4 py-3">{a.service?.name}</td>
                <td className={`px-4 py-3 font-medium ${statusColor[a.status]}`}>{statusLabel[a.status]}</td>
                <td className="px-4 py-3 flex gap-2">
                  {a.status === 'scheduled' && <>
                    <button onClick={() => handleStatus(a.id, 'completed')} className="text-xs bg-green-800 hover:bg-green-700 text-green-200 px-2 py-1 rounded">Concluir</button>
                    <button onClick={() => handleStatus(a.id, 'cancelled')} className="text-xs bg-red-900 hover:bg-red-800 text-red-200 px-2 py-1 rounded">Cancelar</button>
                  </>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
