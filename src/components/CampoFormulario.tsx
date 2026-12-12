import type { ReactNode } from 'react';

interface CampoFormularioProps {
  id: string;
  label: string;
  erro?: string;
  children: ReactNode;
}

export function CampoFormulario({ id, label, erro, children }: CampoFormularioProps) {
  return (
    <div className={`campo ${erro ? 'campo-com-erro' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {erro && <span className="campo-erro">{erro}</span>}
    </div>
  );
}
