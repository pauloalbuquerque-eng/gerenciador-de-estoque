import { Link } from 'react-router-dom';
import { EstadoVazio } from './EstadoVazio';

export function ProdutoNaoEncontrado() {
  return (
    <EstadoVazio titulo="Produto não encontrado" descricao="O registro solicitado não existe ou foi excluído.">
      <Link to="/" className="botao">
        Voltar para a lista
      </Link>
    </EstadoVazio>
  );
}
