interface CarregandoProps {
  texto?: string;
}

export function Carregando({ texto = 'Carregando...' }: CarregandoProps) {
  return (
    <div className="carregando">
      <div className="spinner" />
      <p>{texto}</p>
    </div>
  );
}
