import type { ProdutoDados, ProdutoFormValores } from '../types/Produto';

export type ErrosFormulario = Partial<Record<keyof ProdutoFormValores, string>>;

export function validarProduto(valores: ProdutoFormValores) {
  const erros: ErrosFormulario = {};

  if (valores.nome.trim().length < 3) {
    erros.nome = 'O nome precisa ter pelo menos 3 caracteres.';
  }

  if (valores.descricao.trim().length < 10) {
    erros.descricao = 'A descrição precisa ter pelo menos 10 caracteres.';
  }

  if (!valores.categoria) {
    erros.categoria = 'Selecione uma categoria.';
  }

  const preco = Number(valores.preco.replace(',', '.'));
  if (valores.preco.trim() === '' || Number.isNaN(preco) || preco <= 0) {
    erros.preco = 'Informe um preço maior que zero.';
  }

  const quantidade = Number(valores.quantidade);
  if (valores.quantidade.trim() === '' || !Number.isInteger(quantidade) || quantidade < 0) {
    erros.quantidade = 'A quantidade deve ser um número inteiro igual ou maior que zero.';
  }

  if (!valores.sku.trim()) {
    erros.sku = 'O SKU é obrigatório.';
  }

  return erros;
}

export function converterValores(valores: ProdutoFormValores): ProdutoDados {
  return {
    nome: valores.nome.trim(),
    descricao: valores.descricao.trim(),
    categoria: valores.categoria,
    preco: Number(valores.preco.replace(',', '.')),
    quantidade: Number(valores.quantidade),
    sku: valores.sku.trim().toUpperCase(),
  };
}
