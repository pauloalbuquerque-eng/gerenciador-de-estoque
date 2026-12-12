interface ModalConfirmacaoProps {
  aberto: boolean;
  titulo: string;
  mensagem: string;
  textoConfirmar?: string;
  processando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export function ModalConfirmacao({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  processando = false,
  onConfirmar,
  onCancelar,
}: ModalConfirmacaoProps) {
  if (!aberto) return null;

  return (
    <div className="modal-fundo" onClick={processando ? undefined : onCancelar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="modal-titulo">{titulo}</h3>
        <p>{mensagem}</p>
        <div className="modal-acoes">
          <button type="button" className="botao botao-secundario" onClick={onCancelar} disabled={processando}>
            Cancelar
          </button>
          <button type="button" className="botao botao-perigo" onClick={onConfirmar} disabled={processando}>
            {processando ? 'Excluindo...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
