export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  quantidade: number;
  sku: string;
  dataCadastro: string;
}

// dados que o formulário devolve, já convertidos
export type ProdutoDados = Omit<Produto, 'id' | 'dataCadastro'>;

// no formulário os campos numéricos ficam como string até a validação
export interface ProdutoFormValores {
  nome: string;
  descricao: string;
  categoria: string;
  preco: string;
  quantidade: string;
  sku: string;
}
