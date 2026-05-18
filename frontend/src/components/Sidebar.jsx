import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const navLinkStyle = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-yellow-600 text-zinc-900 font-bold' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`;

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between">
      <div>
        <div className="p-6 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-yellow-500">Barbearia Elite</h2>
        </div>
        <nav className="p-4 flex flex-col gap-2">
          <NavLink to="/dashboard" className={navLinkStyle}>Dashboard</NavLink>
          <NavLink to="/agendamentos" className={navLinkStyle}>Agendamentos</NavLink>
          <NavLink to="/barbeiros" className={navLinkStyle}>Equipe e Preços</NavLink>
          <NavLink to="/servicos" className={navLinkStyle}>Serviços Base</NavLink>
          <NavLink to="/usuarios" className={navLinkStyle}>Gestão de Acessos</NavLink>
        </nav>
      </div>
      <div className="p-6 border-t border-zinc-800">
        <p className="text-sm text-zinc-400 mb-4 truncate">Logado como: <br/><span className="font-bold text-white">{user?.name || user?.email}</span></p>
        <button onClick={() => { logout(); navigate('/'); }} className="w-full py-2 bg-red-900 hover:bg-red-800 text-red-200 rounded transition">Sair</button>
      </div>
    </aside>
  );
}
