import { Link } from 'react-router-dom';
import type { Produto } from '../types/Produto';
import { formatarPreco } from '../utils/formatadores';
import { BadgeEstoque } from './BadgeEstoque';

interface TabelaProdutosProps {
  produtos: Produto[];
  onExcluir: (produto: Produto) => void;
}

export function TabelaProdutos({ produtos, onExcluir }: TabelaProdutosProps) {
  return (
    <div className="tabela-wrapper">
      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>SKU</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td data-label="Nome">{produto.nome}</td>
              <td data-label="Categoria">{produto.categoria}</td>
              <td data-label="Preço">{formatarPreco(produto.preco)}</td>
              <td data-label="Estoque">
                <BadgeEstoque quantidade={produto.quantidade} />
              </td>
              <td data-label="SKU">{produto.sku}</td>
              <td data-label="Ações">
                <div className="acoes">
                  <Link to={`/produtos/${produto.id}`} className="botao botao-pequeno botao-secundario">
                    Ver
                  </Link>
                  <Link to={`/produtos/${produto.id}/editar`} className="botao botao-pequeno">
                    Editar
                  </Link>
                  <button
                    type="button"
                    className="botao botao-pequeno botao-perigo"
                    onClick={() => onExcluir(produto)}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
