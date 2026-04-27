import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Cadastro from "./pages/Register";
import Dashboard from "./pages/Dashboard"
import Solicitacoes from "./pages/Requests"
import Usuarios from "./pages/Users";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/solicitacoes" element={<Solicitacoes />} />
      <Route path="/usuarios" element={<Usuarios />} />
    </Routes>
  );
}

export default App;