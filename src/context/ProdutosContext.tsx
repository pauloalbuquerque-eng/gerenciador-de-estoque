import { createContext, useContext, type ReactNode } from 'react';
import { useProdutos } from '../hooks/useProdutos';

type ProdutosContextTipo = ReturnType<typeof useProdutos>;

const ProdutosContext = createContext<ProdutosContextTipo | null>(null);

export function ProdutosProvider({ children }: { children: ReactNode }) {
  const valor = useProdutos();
  return <ProdutosContext.Provider value={valor}>{children}</ProdutosContext.Provider>;
}

export function useProdutosContext() {
  const contexto = useContext(ProdutosContext);
  if (!contexto) {
    throw new Error('useProdutosContext deve ser usado dentro de ProdutosProvider');
  }
  return contexto;
}
