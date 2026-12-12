import { LIMITE_ESTOQUE_BAIXO } from '../utils/constantes';

interface BadgeEstoqueProps {
  quantidade: number;
}

export function BadgeEstoque({ quantidade }: BadgeEstoqueProps) {
  const baixo = quantidade < LIMITE_ESTOQUE_BAIXO;
  return <span className={`badge ${baixo ? 'badge-alerta' : 'badge-ok'}`}>{quantidade}</span>;
}
