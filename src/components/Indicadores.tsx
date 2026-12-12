import { useMemo } from 'react';
import type { Produto } from '../types/Produto';
import { LIMITE_ESTOQUE_BAIXO } from '../utils/constantes';

interface IndicadoresProps {
  produtos: Produto[];
}

interface CardIndicadorProps {
  titulo: string;
  valor: number;
  destaque?: boolean;
}

function CardIndicador({ titulo, valor, destaque = false }: CardIndicadorProps) {
  return (
    <div className={`card-indicador ${destaque ? 'card-indicador-alerta' : ''}`}>
      <span className="card-indicador-titulo">{titulo}</span>
      <strong className="card-indicador-valor">{valor}</strong>
    </div>
  );
}

export function Indicadores({ produtos }: IndicadoresProps) {
  const { totalProdutos, totalUnidades, estoqueBaixo } = useMemo(() => {
    return {
      totalProdutos: produtos.length,
      totalUnidades: produtos.reduce((soma, p) => soma + p.quantidade, 0),
      estoqueBaixo: produtos.filter((p) => p.quantidade < LIMITE_ESTOQUE_BAIXO).length,
    };
  }, [produtos]);

  return (
    <section className="indicadores">
      <CardIndicador titulo="Produtos cadastrados" valor={totalProdutos} />
      <CardIndicador titulo="Unidades em estoque" valor={totalUnidades} />
      <CardIndicador titulo="Estoque baixo (< 5)" valor={estoqueBaixo} destaque={estoqueBaixo > 0} />
    </section>
  );
}
