import { useCallback, useEffect, useState } from 'react';
import { produtoService } from '../services/produtoService';
import type { Produto } from '../types/Produto';
import { mensagemDeErro } from '../utils/erros';

// concentra a lista de produtos e as operações do CRUD
export function useProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await produtoService.listar();
      setProdutos(dados);
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function criar(produto: Omit<Produto, 'id'>) {
    const novo = await produtoService.criar(produto);
    setProdutos((atuais) => [...atuais, novo]);
    return novo;
  }

  async function atualizar(produto: Produto) {
    const atualizado = await produtoService.atualizar(produto);
    setProdutos((atuais) => atuais.map((p) => (p.id === atualizado.id ? atualizado : p)));
    return atualizado;
  }

  async function excluir(id: string) {
    await produtoService.excluir(id);
    setProdutos((atuais) => atuais.filter((p) => p.id !== id));
  }

  return { produtos, carregando, erro, carregar, criar, atualizar, excluir };
}
