function Header({ alternarTema, temaEscuro }) {
  return (
    <header className="header">
      <h1>Portfólio da Márcia Queiroz</h1>

      <nav>
        <ul>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato">Contato</a></li>
          <li>
            <button onClick={alternarTema}>
              {temaEscuro ? 'Claro' : 'Escuro'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;