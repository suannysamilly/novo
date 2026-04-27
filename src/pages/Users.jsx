import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";


import "./Dashboard.css";

export default function Users() {

const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  
  useEffect(() => {
  async function getUser() {
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { data, error } = await supabase
        .from("users")
        .select("nome")
        .eq("id", user.id)
        .single();

      if (data) {
        setUserData(data);
      }
    }
  }

  getUser();
}, []);
 
  function handleDashboard() {
    navigate("/dashboard");
  }

  function handleRequests() {
    navigate("/solicitacoes");
  }

  function handleUsers() {
    navigate("/usuarios");
  }

  function handleExit() {
    navigate("/");
  }
    return(
        <div className="container">
      <div className="left-container">
        <aside className="sidebar">
          <div className="logo-area">
            <img src="/logo-pe.png" alt="Logo SES/PE" className="logo" />
          </div>

          <div className="app-title">
            <h2>GESTÃO DE ESTOQUE</h2>
          </div>

          <nav className="column">
            <button onClick={handleDashboard}>
              <span className="material-icons">inventory_2</span>
              Estoque
            </button>


            <button onClick={handleRequests}>
              <span className="material-icons">assignment</span>
              Solicitações
            </button>

            <button className="active" onClick={handleUsers}>
              <span className="material-icons">group</span>
              Usuários
            </button>

            <button id="btnLogout" onClick={handleExit}>
              <span className="material-icons">logout</span>
              Sair
            </button>
          </nav>

        </aside>


      </div>

      <main className="main">
        <div className="top-container">
          <h3>Gestão de Usuários</h3>
          <div className="user-info">
            Olá, <span>{userData?.nome}</span>
          </div>
        </div>

        <div className="dashboard-container">


        </div>

        <div className="bottom-container">

        </div>
      </main>
    </div>
    )
}