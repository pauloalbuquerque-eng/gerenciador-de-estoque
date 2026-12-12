import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BadgeEstoque } from '../components/BadgeEstoque';
import { Carregando } from '../components/Carregando';
import { MensagemErro } from '../components/MensagemErro';
import { ModalConfirmacao } from '../components/ModalConfirmacao';
import { ProdutoNaoEncontrado } from '../components/ProdutoNaoEncontrado';
import { useNotificacao } from '../context/NotificacaoContext';
import { useProdutosContext } from '../context/ProdutosContext';
import { useProduto } from '../hooks/useProduto';
import { mensagemDeErro } from '../utils/erros';
import { formatarData, formatarPreco } from '../utils/formatadores';

export function DetalhesProduto() {
  const { id } = useParams();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const { excluir } = useProdutosContext();
  const { notificar } = useNotificacao();
  const navigate = useNavigate();

  const [modalAberto, setModalAberto] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  if (carregando) return <Carregando texto="Carregando produto..." />;
  if (naoEncontrado) return <ProdutoNaoEncontrado />;
  if (erro || !produto) return <MensagemErro mensagem={erro ?? 'Não foi possível carregar o produto.'} />;

  async function confirmarExclusao() {
    if (!produto) return;
    setExcluindo(true);
    try {
      await excluir(produto.id);
      notificar('Produto excluído com sucesso.');
      navigate('/');
    } catch (e) {
      notificar(mensagemDeErro(e), 'erro');
      setExcluindo(false);
      setModalAberto(false);
    }
  }

  return (
    <>
      <div className="pagina-topo">
        <h1>{produto.nome}</h1>
        <div className="acoes">
          <Link to="/" className="botao botao-secundario">
            Voltar
          </Link>
          <Link to={`/produtos/${produto.id}/editar`} className="botao">
            Editar
          </Link>
          <button type="button" className="botao botao-perigo" onClick={() => setModalAberto(true)}>
            Excluir
          </button>
        </div>
      </div>

      <div className="detalhes">
        <dl>
          <div>
            <dt>Código SKU</dt>
            <dd>{produto.sku}</dd>
          </div>
          <div>
            <dt>Categoria</dt>
            <dd>{produto.categoria}</dd>
          </div>
          <div>
            <dt>Preço</dt>
            <dd>{formatarPreco(produto.preco)}</dd>
          </div>
          <div>
            <dt>Quantidade em estoque</dt>
            <dd>
              <BadgeEstoque quantidade={produto.quantidade} />
            </dd>
          </div>
          <div>
            <dt>Data de cadastro</dt>
            <dd>{formatarData(produto.dataCadastro)}</dd>
          </div>
          <div>
            <dt>ID</dt>
            <dd>{produto.id}</dd>
          </div>
          <div className="detalhes-descricao">
            <dt>Descrição</dt>
            <dd>{produto.descricao}</dd>
          </div>
        </dl>
      </div>

      <ModalConfirmacao
        aberto={modalAberto}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${produto.nome}"? Essa ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setModalAberto(false)}
      />
    </>
  );
}
