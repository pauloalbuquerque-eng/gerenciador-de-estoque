import type { Produto } from '../types/Produto';
import { requisicao } from './api';

const ENDPOINT = '/produtos';

export const produtoService = {
  listar() {
    return requisicao<Produto[]>(ENDPOINT);
  },

  buscarPorId(id: string) {
    return requisicao<Produto>(`${ENDPOINT}/${id}`);
  },

  criar(produto: Omit<Produto, 'id'>) {
    return requisicao<Produto>(ENDPOINT, {
      method: 'POST',
      body: JSON.stringify(produto),
    });
  },

  atualizar(produto: Produto) {
    return requisicao<Produto>(`${ENDPOINT}/${produto.id}`, {
      method: 'PUT',
      body: JSON.stringify(produto),
    });
  },

  excluir(id: string) {
    return requisicao<void>(`${ENDPOINT}/${id}`, { method: 'DELETE' });
  },

  // na edição o próprio produto não conta como duplicado
  async skuEmUso(sku: string, idIgnorado?: string) {
    const encontrados = await requisicao<Produto[]>(`${ENDPOINT}?sku=${encodeURIComponent(sku)}`);
    return encontrados.some((p) => p.id !== idIgnorado);
  },
};
