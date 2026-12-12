import { NavLink, Outlet } from 'react-router-dom';
import { Notificacao } from './Notificacao';

export function Layout() {
  return (
    <>
      <header className="cabecalho">
        <div className="container cabecalho-conteudo">
          <NavLink to="/" className="logo">
            Controle de Estoque
          </NavLink>
          <nav className="menu">
            <NavLink to="/" end>
              Produtos
            </NavLink>
            <NavLink to="/produtos/novo">Novo produto</NavLink>
          </nav>
        </div>
      </header>

      <main className="container conteudo">
        <Outlet />
      </main>

      <Notificacao />
    </>
  );
}
