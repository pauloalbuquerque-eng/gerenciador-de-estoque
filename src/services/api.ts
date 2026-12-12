const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export class ApiError extends Error {
  status?: number;

  constructor(mensagem: string, status?: number) {
    super(mensagem);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function requisicao<T>(caminho: string, opcoes?: RequestInit): Promise<T> {
  let resposta: Response;

  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    });
  } catch {
    throw new ApiError('Não foi possível conectar com a API. Verifique se o JSON Server está rodando.');
  }

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new ApiError('Registro não encontrado.', 404);
    }
    throw new ApiError(`Erro na requisição (status ${resposta.status}).`, resposta.status);
  }

  const texto = await resposta.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}
