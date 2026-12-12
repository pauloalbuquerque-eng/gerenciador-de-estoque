import { useNotificacao } from '../context/NotificacaoContext';

export function Notificacao() {
  const { notificacao, fechar } = useNotificacao();

  if (!notificacao) return null;

  return (
    <div className={`notificacao notificacao-${notificacao.tipo}`} role="status">
      <span>{notificacao.texto}</span>
      <button type="button" onClick={fechar} aria-label="Fechar">
        ×
      </button>
    </div>
  );
}
