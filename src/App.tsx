import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { NotificacaoProvider } from './context/NotificacaoContext';
import { ProdutosProvider } from './context/ProdutosContext';
import { CadastroProduto } from './pages/CadastroProduto';
import { DetalhesProduto } from './pages/DetalhesProduto';
import { EditarProduto } from './pages/EditarProduto';
import { ListaProdutos } from './pages/ListaProdutos';
import { PaginaNaoEncontrada } from './pages/PaginaNaoEncontrada';

function App() {
  return (
    <BrowserRouter>
      <NotificacaoProvider>
        <ProdutosProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<ListaProdutos />} />
              <Route path="/produtos" element={<Navigate to="/" replace />} />
              <Route path="/produtos/novo" element={<CadastroProduto />} />
              <Route path="/produtos/:id" element={<DetalhesProduto />} />
              <Route path="/produtos/:id/editar" element={<EditarProduto />} />
              <Route path="*" element={<PaginaNaoEncontrada />} />
            </Route>
          </Routes>
        </ProdutosProvider>
      </NotificacaoProvider>
    </BrowserRouter>
  );
}

export default App;
