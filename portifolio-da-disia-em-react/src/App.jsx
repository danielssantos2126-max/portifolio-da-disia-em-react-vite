import React, { useState } from 'react';
import ProjectCard from './components/ProjectCard';
import './index.css';
import Header from './components/Header';
import fotoPerfil from './assets/foto.jpg' 

const meuProjetos = [
 {
    id: 1, 
    titulo: "Projeto 1 - SmartHome Secure IoT",
    descricao: "É um Sistema de Segurança Residencial Inteligente", 
    link: "https://github.com/danielssantos2126-max/SmartHome-Secure-IoT"
 },

 {
    id: 2, 
    titulo: "Projeto 2 - Portifólio Profissional",
    descricao: "É um meu portfólio feito por HTML, CSS3 e JavaScript",
    link: "https://github.com/danielssantos2126-max/meu-portifolio-em-html-css-javascript"
 }
];

function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const alternarTema = () => setTemaEscuro(!temaEscuro);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    msg: ''
  });

  const [mensagemStatus, setMensagemStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nome || !formData.email || !formData.msg) {
      setMensagemStatus("Preencha todos os campos");
    } else {
      setMensagemStatus(`Obrigado, ${formData.nome}! Mensagem enviada.`);
      setFormData({ nome: '', email: '', msg: '' });
    }
  };

  return (
    <div className={temaEscuro ? 'dark' : ''}>

      <header className="header">
        <h1>Portfólio da Disia</h1>

        <nav>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>

        <button className="dark-btn" onClick={alternarTema}>
          {temaEscuro ? 'Modo Claro' : 'Modo Escuro'}
        </button>
      </header>

      <section id="sobre" className="sobre">
      <img src={fotoPerfil} alt="Foto da Disia" />
        <h2 className="nome">Valdisia Cardoso da Silva</h2>
        <p className="cargo">Desenvolvedor Web em formação</p>
        <p className="descricao"> Estudante de Sistemas para Internet.</p>
      </section>

      <section id="projetos" className="projetos">
        <h2>Meus Projetos</h2>
<div className="projetos-container">
        {meuProjetos.map((projeto) => (
          <ProjectCard
          key={projeto.id}
          titulo={projeto.titulo}
          descricao={projeto.descricao}
          link={projeto.link}
          />
        ))}
</div>
      </section>

      <section id="contato" className="contato">
        <h2>Contato</h2>

        <form onSubmit={handleSubmit}>
          <div className="campo">
            <label>Nome:</label>
            <input
              type="text"
              value={formData.nome}
              onChange={(e) =>
                setFormData({ ...formData, nome: e.target.value })
              }
            />
          </div>

          <div className="campo">
            <label>Email:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="campo">
            <label>Mensagem:</label>
            <textarea
              value={formData.msg}
              onChange={(e) =>
                setFormData({ ...formData, msg: e.target.value })
              }
            />
          </div>

          <button type="submit">Enviar Mensagem</button>
        </form>

        {mensagemStatus && (
          <p style={{ color: mensagemStatus.includes("Obrigado") ? "green" : "red" }}>
            {mensagemStatus}
          </p>
        )}
      </section>

      <footer className="footer">
  <p>&copy; 2026 - Desenvolvido por Valdisia Cardoso da Silva</p>
</footer>

    </div>
  );
}

export default App;