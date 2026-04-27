import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [open, setOpen] = useState(false);
  const [tipo, setTipo] = useState("");

  const [form, setForm] = useState({
    name: "",
    model: "",
    serial: "",
    quantidade: 1,
    type: "",
    empresa: "",
    tombamento: ""
  });


  async function handleSubmit(e) {
  e.preventDefault();

  const { error } = await supabase
    .from("stock")
    .insert([form]);

  if (error) {
    console.log(error.message);
    return;
  }

  alert("Item salvo!"); /*trocar o alert por um card */

  // 🔥 ISSO AQUI RESOLVE SEU PROBLEMA
  await fetchData();
}


const [totalItens, setTotalItens] = useState(0);

async function fetchData() {
  const { data, error } = await supabase
    .from("stock")
    .select("quantidade");

  if (error) {
    console.log(error);
    return;
  }

  const total = (data || []).reduce(
    (acc, item) => acc + item.quantidade,
    0
  );

  setTotalItens(total);
}

useEffect(() => {
  fetchData();

  const channel = supabase
    .channel("stock-changes")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "stock" },
      () => fetchData()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, []);




  useEffect(() => {
    async function getUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from("users")
        .select("name")
        .eq("id", user.id)
        .maybeSingle();

      if (!error) {
        setUserData(data);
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

  return (
    <div className="container">
      {/* SIDEBAR */}
      <div className="left-container">
        <aside className="sidebar">
          <div className="logo-area">
            <img src="/logo-pe.png" alt="Logo SES/PE" className="logo" />
          </div>

          <div className="app-title">
            <h2>GESTÃO DE ESTOQUE</h2>
          </div>

          <nav className="column">
            <button className="active" onClick={handleDashboard}>
              <span className="material-icons">inventory_2</span>
              Estoque
            </button>

            <button onClick={handleRequests}>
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
          <h3>Painel de Controle</h3>
          <div className="user-info">
            Olá, <span>{userData?.nome}</span>
          </div>
        </div>

        {/* CARDS */}
        <div className="cards-container">
          <div className="card-resumo">
            <h3 className="card-resumo-text">Total Itens</h3>
            <p className="card-resumo-value">{totalItens}</p>
          </div>

          <div className="card-resumo">
            <h3 className="card-resumo-text">Solicitações Pendentes</h3>
            <p className="card-resumo-value">0</p>
          </div>

          <div className="card-resumo">
            <h3 className="card-resumo-text">Meus Pedidos</h3>
            <p className="card-resumo-value">0</p>
          </div>
        </div>

        {/* WORKSPACE */}
        <div className="workspace">
          <div className="top-section">
            <div className="chart-box">
              <canvas />
            </div>

            <div className="actions-box">
              <h2>Controle de Estoque</h2>

              <input
                type="text"
                placeholder="🔍 Buscar item por nome..."
              />

              <div className="buttons-row">
                <button
                  className="btn-green"
                  onClick={() => setOpen(true)}
                >
                  <span className="material-icons">add</span>
                  Novo Item
                </button>

                <button className="btn-gray">
                  <span className="material-icons">date_range</span>
                  Relatório
                </button>
              </div>
            </div>
          </div>

          {/* TABELA */}
          <div className="tabela-container">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Modelo</th>
                  <th>Série</th>
                  <th>Qtd</th>
                  <th>Tipo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody />
            </table>

            <p className="empty-msg">
              Nenhum item cadastrado.
            </p>
          </div>
        </div>
      </main>

      {/* MODAL */}
      {open && (
        <div
          className="modal-overlay"
          onClick={() => setOpen(false)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Adicionar Novo Item</h3>

              <span
                className="close-modal"
                onClick={() => setOpen(false)}
              >
                &times;
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nome do Item</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Modelo</label>
                <input type="text" required
                  value={form.model}
                  onChange={(e) =>
                    setForm({ ...form, model: e.target.value })
                  } />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Série</label>
                  <input
                    type="text"
                    value={form.serial}
                    onChange={(e) =>
                      setForm({ ...form, serial: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Quantidade</label>

                  <input
                    type="number"
                    value={form.quantidade}
                    min="1"
                    onChange={(e) =>
                      setForm({ ...form, quantidade: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="form-group-last">
                <label>Tipo</label>
                <select
                  value={tipo}
                  required
                  onChange={(e) => {
                    setTipo(e.target.value);
                    setForm({ ...form, type: e.target.value });
                  }}
                >
                  <option value="">Selecione...</option>
                  <option value="proprio">Próprio</option>
                  <option value="locado">Locado</option>
                  <option value="consumivel">Consumível</option>
                </select>
              </div>{tipo === "proprio" && (
                <div className="form-group tombamento">
                  <label >Nº Tombamento</label>
                  <input type="text" onChange={(e) =>
                    setForm({ ...form, tombamento: e.target.value })
                  } placeholder="Digite o número do Tombamento" />
                </div>)}
              {["locado", "consumivel"].includes(tipo) && (
                <div className="form-group empresa">
                  <label>Nome da Empresa</label>
                  <input type="text" onChange={(e) =>
                    setForm({ ...form, empresa: e.target.value })
                  } placeholder="Fornecedor ou locadora" />
                </div>
              )}


              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-cancelar"
                >
                  Cancelar
                </button>

                <button type="submit" className="btn-salvar">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;