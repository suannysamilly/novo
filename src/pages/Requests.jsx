import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";


import "./Dashboard.css";

export default function Requests() {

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


  const [requests, setRequests] = useState([]);
  useEffect(() => {
    async function fetchRequests() {
      const { data, error } = await supabase
        .from("requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
        return;
      }

      setRequests(data);
    }

    fetchRequests();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const newRequest = {
      item: formData.get("item"),
      quantidade: Number(formData.get("quantidade")),
      unidade: formData.get("unidade"),
      sector: formData.get("sector"),
      name: formData.get("name"),
      observacoes: formData.get("observacoes"),
    };

    const { error } = await supabase
      .from("requests")
      .insert([newRequest]);

    if (error) {
      console.log(error);
      return;
    }

    alert("Solicitação enviada!");

    e.target.reset();
  }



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

  return (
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
            <button id="menuEstoque" onClick={handleDashboard}>
              <span className="material-icons">inventory_2</span>
              Estoque
            </button>


            <button className="active" onClick={handleRequests}>
              <span className="material-icons">assignment</span>
              Solicitações
            </button>

            <button onClick={handleUsers}>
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
      {/* MAIN */}
      <main className="main">
        <div className="top-container">
          <h3>Gestão de Solicitações</h3>
          <div className="user-info">
            Olá, <span>{userData?.nome}</span>
          </div>
        </div>


        <div className="card">
          <details>
            <summary>
              <span>
                <span className="material-icons" >
                  add_circle
                </span>
                Nova Solicitação
              </span>
            </summary>

            <div className="details-content">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group-first">
                    <label className="input-text">Item Necessário</label>
                    <select name="item" required>
                      <option value="monitor">Monitor</option>
                      <option value="desktop">Desktop</option>
                      <option value="teclado">Teclado</option>
                      <option value="mouse">Mouse</option>
                      <option value="headphones">Headphones</option>
                      <option value="webcam">Webcam</option>
                      <option value="impressora">Impressora</option>
                    </select>
                  </div>

                  <div className="form-group-first" >
                    <label className="input-text">Quantidade</label>
                    <input name="quantidade" type="number" placeholder="1" required />
                  </div>
                </div>

                <h4>Dados de Destino</h4>

                <div className="form-row">
                  <div className="form-group">
                    <label className="input-text">Unidade de Destino</label>
                    <select name="unidade" required>
                      <option value="">Selecione...</option>
                      <option>Sede Administrativa</option>
                      <option>Almoxarifado Central</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="input-text">Setor de Destino</label>
                    <input name="sector" type="text" placeholder="DGIIS" required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="input-text">Nome do Recebedor</label>
                  <input name="name" type="text" placeholder="Nome de quem irá receber..." required />
                </div>

                <div className="form-group-last">
                  <label className="input-text">Observações</label>
                  <input name="observacoes" type="text" />
                </div>

                <div className="btn-container">
                  <button type="submit" className="btn-entrar">Confirmar Solicitação</button>
                </div>
              </form>
            </div>
          </details>
        </div>
        {/* TABELA */}
        <div className="card">
          <h2>Acompanhamento</h2>

          <div className="tabela-container">
            <table>
              <thead>
                <tr>
                  <th>Data/Hora</th>
                  <th>Item</th>
                  <th>Qtd</th>
                  <th>Origem</th>
                  <th>Destino</th>
                  <th>Solicitante</th>
                  <th>Recebedor</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req.id}>
                    <td>{new Date(req.created_at).toLocaleString()}</td>
                    <td>{req.item}</td>
                    <td>{req.quantidade}</td>
                    <td>{req.unidade}</td>
                    <td>{req.sector}</td>
                    <td>{req.name}</td>
                    <td>{req.name}</td>
                    <td>{req.status}</td>
                    <td>
                      <button>Aprovar</button>
                      <button>Negar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

    </div>
  );
}