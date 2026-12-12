import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { produtoService } from '../services/produtoService';
import type { ProdutoDados, ProdutoFormValores } from '../types/Produto';
import { CATEGORIAS } from '../utils/constantes';
import { mensagemDeErro } from '../utils/erros';
import { converterValores, validarProduto, type ErrosFormulario } from '../utils/validacao';
import { CampoFormulario } from './CampoFormulario';

const VALORES_VAZIOS: ProdutoFormValores = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  quantidade: '',
  sku: '',
};

interface ProdutoFormProps {
  valoresIniciais?: ProdutoFormValores;
  produtoId?: string; // preenchido quando é edição
  textoBotao: string;
  onSubmit: (dados: ProdutoDados) => Promise<void>;
}

export function ProdutoForm({ valoresIniciais, produtoId, textoBotao, onSubmit }: ProdutoFormProps) {
  const [valores, setValores] = useState<ProdutoFormValores>(valoresIniciais ?? VALORES_VAZIOS);
  const [erros, setErros] = useState<ErrosFormulario>({});
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores((atual) => ({ ...atual, [name]: value }));
    // limpa o erro do campo quando o usuário começa a corrigir
    if (erros[name as keyof ProdutoFormValores]) {
      setErros((atual) => ({ ...atual, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;

    const errosEncontrados = validarProduto(valores);
    setErros(errosEncontrados);
    if (Object.keys(errosEncontrados).length > 0) return;

    setEnviando(true);
    setErroEnvio(null);

    try {
      const dados = converterValores(valores);

      const skuDuplicado = await produtoService.skuEmUso(dados.sku, produtoId);
      if (skuDuplicado) {
        setErros({ sku: 'Já existe um produto cadastrado com esse SKU.' });
        return;
      }

      await onSubmit(dados);
    } catch (erro) {
      setErroEnvio(mensagemDeErro(erro));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {erroEnvio && <div className="alerta alerta-erro">{erroEnvio}</div>}

      <div className="formulario-grid">
        <CampoFormulario id="nome" label="Nome *" erro={erros.nome}>
          <input id="nome" name="nome" type="text" value={valores.nome} onChange={handleChange} />
        </CampoFormulario>

        <CampoFormulario id="sku" label="Código SKU *" erro={erros.sku}>
          <input
            id="sku"
            name="sku"
            type="text"
            placeholder="Ex: SHA-001"
            value={valores.sku}
            onChange={handleChange}
          />
        </CampoFormulario>

        <CampoFormulario id="categoria" label="Categoria *" erro={erros.categoria}>
          <select id="categoria" name="categoria" value={valores.categoria} onChange={handleChange}>
            <option value="">Selecione...</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </CampoFormulario>

        <CampoFormulario id="preco" label="Preço (R$) *" erro={erros.preco}>
          <input
            id="preco"
            name="preco"
            type="number"
            step="0.01"
            min="0"
            value={valores.preco}
            onChange={handleChange}
          />
        </CampoFormulario>

        <CampoFormulario id="quantidade" label="Quantidade *" erro={erros.quantidade}>
          <input
            id="quantidade"
            name="quantidade"
            type="number"
            step="1"
            min="0"
            value={valores.quantidade}
            onChange={handleChange}
          />
        </CampoFormulario>
      </div>

      <CampoFormulario id="descricao" label="Descrição *" erro={erros.descricao}>
        <textarea id="descricao" name="descricao" rows={4} value={valores.descricao} onChange={handleChange} />
      </CampoFormulario>

      <div className="formulario-acoes">
        <Link to="/" className="botao botao-secundario">
          Cancelar
        </Link>
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? 'Salvando...' : textoBotao}
        </button>
      </div>
    </form>
  );
}
