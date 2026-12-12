import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

type TipoNotificacao = 'sucesso' | 'erro';

interface Notificacao {
  texto: string;
  tipo: TipoNotificacao;
}

interface NotificacaoContextTipo {
  notificacao: Notificacao | null;
  notificar: (texto: string, tipo?: TipoNotificacao) => void;
  fechar: () => void;
}

const NotificacaoContext = createContext<NotificacaoContextTipo | null>(null);

export function NotificacaoProvider({ children }: { children: ReactNode }) {
  const [notificacao, setNotificacao] = useState<Notificacao | null>(null);

  const notificar = useCallback((texto: string, tipo: TipoNotificacao = 'sucesso') => {
    setNotificacao({ texto, tipo });
  }, []);

  const fechar = useCallback(() => setNotificacao(null), []);

  // some sozinha depois de alguns segundos
  useEffect(() => {
    if (!notificacao) return;
    const timer = setTimeout(() => setNotificacao(null), 3500);
    return () => clearTimeout(timer);
  }, [notificacao]);

  return (
    <NotificacaoContext.Provider value={{ notificacao, notificar, fechar }}>
      {children}
    </NotificacaoContext.Provider>
  );
}

export function useNotificacao() {
  const contexto = useContext(NotificacaoContext);
  if (!contexto) {
    throw new Error('useNotificacao deve ser usado dentro de NotificacaoProvider');
  }
  return contexto;
}
