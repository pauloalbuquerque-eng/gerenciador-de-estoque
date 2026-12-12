export function mensagemDeErro(erro: unknown) {
  if (erro instanceof Error) return erro.message;
  return 'Ocorreu um erro inesperado.';
}
