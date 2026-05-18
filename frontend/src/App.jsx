import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import DefaultLayout from './layouts/DefaultLayout';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import Barbers from './pages/Barbers';
import Appointments from './pages/Appointments';
import Users from './pages/Users';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<PrivateRoute />}><Route element={<DefaultLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/agendamentos" element={<Appointments />} />
            <Route path="/barbeiros" element={<Barbers />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/usuarios" element={<Users />} />
          </Route></Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
