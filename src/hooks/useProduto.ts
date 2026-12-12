import { useEffect, useState } from 'react';
import { ApiError } from '../services/api';
import { produtoService } from '../services/produtoService';
import type { Produto } from '../types/Produto';
import { mensagemDeErro } from '../utils/erros';

// busca um único produto pelo id (usado nas telas de detalhes e edição)
export function useProduto(id: string | undefined) {
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    if (!id) {
      setNaoEncontrado(true);
      setCarregando(false);
      return;
    }

    let ativo = true;

    async function buscar(produtoId: string) {
      setCarregando(true);
      setErro(null);
      setNaoEncontrado(false);
      try {
        const dados = await produtoService.buscarPorId(produtoId);
        if (ativo) setProduto(dados);
      } catch (e) {
        if (!ativo) return;
        if (e instanceof ApiError && e.status === 404) {
          setNaoEncontrado(true);
        } else {
          setErro(mensagemDeErro(e));
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    buscar(id);

    return () => {
      ativo = false;
    };
  }, [id]);

  return { produto, carregando, erro, naoEncontrado };
}
