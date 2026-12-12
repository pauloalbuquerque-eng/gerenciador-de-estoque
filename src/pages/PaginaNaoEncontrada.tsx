import { Link } from 'react-router-dom';
import { EstadoVazio } from '../components/EstadoVazio';

export function PaginaNaoEncontrada() {
  return (
    <EstadoVazio titulo="Página não encontrada" descricao="O endereço acessado não existe.">
      <Link to="/" className="botao">
        Ir para o início
      </Link>
    </EstadoVazio>
  );
}
