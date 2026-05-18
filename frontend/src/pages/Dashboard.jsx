import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/appointments').then(r => setAppointments(r.data)).catch(() => {});
    api.get('/barbers').then(r => setBarbers(r.data)).catch(() => {});
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.appointmentDate === today);
  const scheduled = appointments.filter(a => a.status === 'scheduled').length;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <p className="text-zinc-400 text-sm mb-1">Agendamentos Hoje</p>
          <p className="text-3xl font-bold text-yellow-500">{todayAppointments.length}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <p className="text-zinc-400 text-sm mb-1">Barbeiros Ativos</p>
          <p className="text-3xl font-bold text-yellow-500">{barbers.filter(b => b.active).length}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <p className="text-zinc-400 text-sm mb-1">Serviços Cadastrados</p>
          <p className="text-3xl font-bold text-yellow-500">{services.length}</p>
        </div>
      </div>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">Próximos Agendamentos</h2>
        {scheduled === 0 ? (
          <p className="text-zinc-500">Nenhum agendamento pendente.</p>
        ) : (
          <p className="text-zinc-400">{scheduled} agendamento(s) pendente(s).</p>
        )}
      </div>
    </div>
  );
}
