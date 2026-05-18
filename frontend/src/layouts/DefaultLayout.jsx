import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function DefaultLayout() {
  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto"><Outlet /></main>
    </div>
  );
}
