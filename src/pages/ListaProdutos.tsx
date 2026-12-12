import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Carregando } from '../components/Carregando';
import { EstadoVazio } from '../components/EstadoVazio';
import { FiltroProdutos } from '../components/FiltroProdutos';
import { Indicadores } from '../components/Indicadores';
import { MensagemErro } from '../components/MensagemErro';
import { ModalConfirmacao } from '../components/ModalConfirmacao';
import { TabelaProdutos } from '../components/TabelaProdutos';
import { useNotificacao } from '../context/NotificacaoContext';
import { useProdutosContext } from '../context/ProdutosContext';
import type { Produto } from '../types/Produto';
import { mensagemDeErro } from '../utils/erros';

export function ListaProdutos() {
  const { produtos, carregando, erro, carregar, excluir } = useProdutosContext();
  const { notificar } = useNotificacao();

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [produtoParaExcluir, setProdutoParaExcluir] = useState<Produto | null>(null);
  const [excluindo, setExcluindo] = useState(false);

  const categorias = useMemo(() => {
    return [...new Set(produtos.map((p) => p.categoria))].sort();
  }, [produtos]);

  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return produtos.filter((p) => {
      const nomeConfere = p.nome.toLowerCase().includes(termo);
      const categoriaConfere = !categoria || p.categoria === categoria;
      return nomeConfere && categoriaConfere;
    });
  }, [produtos, busca, categoria]);

  async function confirmarExclusao() {
    if (!produtoParaExcluir) return;
    setExcluindo(true);
    try {
      await excluir(produtoParaExcluir.id);
      notificar(`Produto "${produtoParaExcluir.nome}" excluído com sucesso.`);
      setProdutoParaExcluir(null);
    } catch (e) {
      notificar(mensagemDeErro(e), 'erro');
    } finally {
      setExcluindo(false);
    }
  }

  function renderizarConteudo() {
    if (carregando) return <Carregando texto="Carregando produtos..." />;

    if (erro) return <MensagemErro mensagem={erro} onTentarNovamente={carregar} />;

    if (produtos.length === 0) {
      return (
        <EstadoVazio titulo="Nenhum produto cadastrado" descricao="Comece cadastrando o primeiro produto do estoque.">
          <Link to="/produtos/novo" className="botao">
            Cadastrar produto
          </Link>
        </EstadoVazio>
      );
    }

    return (
      <>
        <Indicadores produtos={produtos} />

        <FiltroProdutos
          busca={busca}
          categoria={categoria}
          categorias={categorias}
          onBuscaChange={setBusca}
          onCategoriaChange={setCategoria}
        />

        {produtosFiltrados.length === 0 ? (
          <EstadoVazio
            titulo="Nenhum produto encontrado"
            descricao="Não há produtos que correspondam à busca ou ao filtro selecionado."
          />
        ) : (
          <TabelaProdutos produtos={produtosFiltrados} onExcluir={setProdutoParaExcluir} />
        )}
      </>
    );
  }

  return (
    <>
      <div className="pagina-topo">
        <h1>Produtos</h1>
        <Link to="/produtos/novo" className="botao">
          + Novo produto
        </Link>
      </div>

      {renderizarConteudo()}

      <ModalConfirmacao
        aberto={produtoParaExcluir !== null}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${produtoParaExcluir?.nome}"? Essa ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setProdutoParaExcluir(null)}
      />
    </>
  );
}
