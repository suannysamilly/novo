import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from '../supabaseClient'

import "..//App.css";

async function cadastrar({ email, senha, nome, unidade, setor }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha,
  });

  if (error) {
    console.log("Erro:", error.message);
    return;
  }

  // Aqui você pode salvar dados extras depois (ex: tabela users)
  console.log("Usuário criado:", data);
}
function Cadastro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    email: "",
    unidade: "",
    setor: "",
    senha: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
function handleSwitch(e) {
        e.preventDefault();
        navigate("/");
    }
  async function handleSubmit(e) {
    e.preventDefault();

    await cadastrar(form);

    navigate("/");  
  }


    return (
        <div className="main-container">
            <div className="left-panel">
                <div className="content-wrapper">
                    <img src="/logo-pe.png" alt="Logo SES/PE" className="logo" />
                    <h1 className="title">GESTÃO DE ESTOQUE</h1>
                </div>
            </div>

            <div className="right-panel">
                <form className="form-content" onSubmit={handleSubmit}>
                    <h2 className="form-title">Novo Cadastro</h2>

                    <div className="input-group-first">
                        {/* <label>Nome Completo</label> */}
                        <input type="text" name="nome" placeholder="Digite seu nome completo" onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        {/* <label>Email Corporativo</label> */}
                        <input type="email" name="email" placeholder="Digite seu email" onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="input-group" >
                            {/* <label>UNIDADE</label> */}
                            <select name="unidade"onChange={handleChange} required>
                                <option value="">UNIDADE</option>
                                <option>SEDE ADMINISTRATIVA (SES/PE)</option>
                                <option>FUSAM</option>
                            </select>
                        </div>

                        <div className="input-group">
                            {/* <label>SETOR</label> */}
                            <input type="text" name="setor" placeholder="Setor" onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="input-group-last">
                        {/* <label>SETOR</label> */}
                        
                        <input type="password" name="senha" placeholder="Crie uma senha segura" onChange={handleChange} required />
                        <div className="bottom-link">
                            <p>
                                Já possui conta?{" "}
                                <a href="#" onClick={handleSwitch}>
                                    Realizar Login
                                </a>
                            </p>
                        </div>
                    </div>

                        <div className="btn-container">
                            <button type="submit" className="btn-entrar">
                                Confirmar Cadastro
                            </button>
                        </div>

                </form>
            </div>
        </div>
    );
}

export default Cadastro;