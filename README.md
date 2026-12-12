# Controle de Estoque

Aplicação web (SPA) para gerenciamento de produtos e controle básico de estoque, feita para a avaliação final da unidade de **Desenvolvimento de Interfaces de Usuário para Web**.

O sistema permite cadastrar, listar, buscar, visualizar, editar e excluir produtos. Os dados ficam em uma API REST simulada com o JSON Server.

**Estudante:** Paulo Bastos Nicioli de Albuquerque
**RA:** 26001930

## Funcionalidades

- Cadastro de produtos com validação dos campos (nome, descrição, categoria, preço, quantidade e SKU)
- Verificação de SKU duplicado consultando a API
- Data de cadastro preenchida automaticamente
- Listagem em tabela (no celular vira cartões)
- Busca por nome e filtro por categoria
- Página de detalhes acessada pelo id do produto (`/produtos/:id`)
- Edição com as mesmas validações do cadastro
- Exclusão com confirmação
- Indicadores: total de produtos, total de unidades em estoque e produtos com estoque baixo (menos de 5 unidades)
- Mensagens de carregamento, sucesso, erro e estado vazio
- Botões desabilitados durante o envio para evitar requisições repetidas
- Layout responsivo

## Tecnologias

- React 18 + Vite
- TypeScript
- React Router DOM
- Fetch API
- JSON Server
- CSS puro

## Estrutura de pastas

```
src/
├── components/   # componentes reutilizáveis (formulário, tabela, modal, indicadores...)
├── context/      # contextos de produtos e de notificações
├── hooks/        # custom hooks (useProdutos e useProduto)
├── pages/        # páginas ligadas às rotas
├── services/     # chamadas HTTP para a API
├── types/        # interfaces TypeScript
└── utils/        # validação, formatação e constantes
```

## Como executar

Pré-requisito: Node.js 18 ou superior.

1. Clone o repositório e entre na pasta:

```bash
git clone <url-do-repositorio>
cd gerenciador-estoque
```

2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

4. Em um terminal, suba a API:

```bash
npm run api
```

A API fica disponível em `http://localhost:3001/produtos`.

5. Em outro terminal, rode a aplicação:

```bash
npm run dev
```

Acesse `http://localhost:5173`.

## Configuração da API

A URL da API é definida pela variável de ambiente `VITE_API_URL` no arquivo `.env`:

```
VITE_API_URL=http://localhost:3001
```

Se mudar a porta do JSON Server, é só alterar essa variável e reiniciar o `npm run dev`.

### Endpoints utilizados

| Operação          | Método | Endpoint         |
| ----------------- | ------ | ---------------- |
| Listar produtos   | GET    | `/produtos`      |
| Consultar produto | GET    | `/produtos/:id`  |
| Cadastrar produto | POST   | `/produtos`      |
| Atualizar produto | PUT    | `/produtos/:id`  |
| Excluir produto   | DELETE | `/produtos/:id`  |

## Rotas da aplicação

| Rota                   | Página               |
| ---------------------- | -------------------- |
| `/`                    | Listagem de produtos |
| `/produtos/novo`       | Cadastro             |
| `/produtos/:id`        | Detalhes             |
| `/produtos/:id/editar` | Edição               |
