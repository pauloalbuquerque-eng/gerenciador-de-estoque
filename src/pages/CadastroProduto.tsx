import { useNavigate } from 'react-router-dom';
import { ProdutoForm } from '../components/ProdutoForm';
import { useNotificacao } from '../context/NotificacaoContext';
import { useProdutosContext } from '../context/ProdutosContext';
import type { ProdutoDados } from '../types/Produto';
import { dataDeHoje } from '../utils/formatadores';

export function CadastroProduto() {
  const { criar } = useProdutosContext();
  const { notificar } = useNotificacao();
  const navigate = useNavigate();

  async function salvar(dados: ProdutoDados) {
    await criar({ ...dados, dataCadastro: dataDeHoje() });
    notificar('Produto cadastrado com sucesso!');
    navigate('/');
  }

  return (
    <>
      <div className="pagina-topo">
        <h1>Novo produto</h1>
      </div>
      <ProdutoForm textoBotao="Cadastrar" onSubmit={salvar} />
    </>
  );
}
