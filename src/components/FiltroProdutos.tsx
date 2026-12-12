interface FiltroProdutosProps {
  busca: string;
  categoria: string;
  categorias: string[];
  onBuscaChange: (valor: string) => void;
  onCategoriaChange: (valor: string) => void;
}

export function FiltroProdutos({
  busca,
  categoria,
  categorias,
  onBuscaChange,
  onCategoriaChange,
}: FiltroProdutosProps) {
  return (
    <div className="filtros">
      <input
        type="search"
        placeholder="Buscar por nome..."
        value={busca}
        onChange={(e) => onBuscaChange(e.target.value)}
        aria-label="Buscar por nome"
      />
      <select
        value={categoria}
        onChange={(e) => onCategoriaChange(e.target.value)}
        aria-label="Filtrar por categoria"
      >
        <option value="">Todas as categorias</option>
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
