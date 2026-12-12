import type { ReactNode } from 'react';

interface EstadoVazioProps {
  titulo: string;
  descricao?: string;
  children?: ReactNode;
}

export function EstadoVazio({ titulo, descricao, children }: EstadoVazioProps) {
  return (
    <div className="estado-vazio">
      <h3>{titulo}</h3>
      {descricao && <p>{descricao}</p>}
      {children}
    </div>
  );
}
