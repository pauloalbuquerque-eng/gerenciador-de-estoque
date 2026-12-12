import { useNavigate, useParams } from 'react-router-dom';
import { Carregando } from '../components/Carregando';
import { MensagemErro } from '../components/MensagemErro';
import { ProdutoForm } from '../components/ProdutoForm';
import { ProdutoNaoEncontrado } from '../components/ProdutoNaoEncontrado';
import { useNotificacao } from '../context/NotificacaoContext';
import { useProdutosContext } from '../context/ProdutosContext';
import { useProduto } from '../hooks/useProduto';
import type { ProdutoDados } from '../types/Produto';

export function EditarProduto() {
  const { id } = useParams();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const { atualizar } = useProdutosContext();
  const { notificar } = useNotificacao();
  const navigate = useNavigate();

  if (carregando) return <Carregando texto="Carregando produto..." />;
  if (naoEncontrado) return <ProdutoNaoEncontrado />;
  if (erro || !produto) return <MensagemErro mensagem={erro ?? 'Não foi possível carregar o produto.'} />;

  async function salvar(dados: ProdutoDados) {
    if (!produto) return;
    // mantém id e data de cadastro originais
    await atualizar({ ...produto, ...dados });
    notificar('Produto atualizado com sucesso!');
    navigate(`/produtos/${produto.id}`);
  }

  return (
    <>
      <div className="pagina-topo">
        <h1>Editar produto</h1>
      </div>
      <ProdutoForm
        produtoId={produto.id}
        textoBotao="Salvar alterações"
        onSubmit={salvar}
        valoresIniciais={{
          nome: produto.nome,
          descricao: produto.descricao,
          categoria: produto.categoria,
          preco: String(produto.preco),
          quantidade: String(produto.quantidade),
          sku: produto.sku,
        }}
      />
    </>
  );
}
