// frontend/src/App.jsx
import Users from './pages/Users'; // Importe no topo

// ... dentro do <Routes>, junto com as outras rotas protegidas:
<Route path="/usuarios" element={<Users />} />