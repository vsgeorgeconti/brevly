# Brev.ly

Encurtador de URLs desenvolvido como desafio prático do módulo **Fundamentos Técnicos e Estratégicos**.

## Funcionalidades

- Criar links encurtados com validação de formato
- Listar, copiar e excluir links cadastrados
- Redirecionar automaticamente ao acessar um link encurtado
- Contagem de acessos por link
- Exportar relatório CSV enviado ao Cloudflare R2 e disponível via URL pública
- Página 404 personalizada para links inexistentes

## Tecnologias

### Back-end
- **Fastify** — framework HTTP
- **Drizzle ORM** — ORM com suporte a migrations
- **PostgreSQL** — banco de dados relacional
- **Zod** — validação de schema
- **AWS SDK / Cloudflare R2** — armazenamento e CDN do CSV
- **TypeScript** com NodeNext module resolution

### Front-end
- **React 19** + **Vite** — SPA
- **TailwindCSS v4** — estilização com design tokens via `@theme`
- **React Query** — gerenciamento de estado assíncrono
- **React Hook Form** + **Zod** — formulários com validação
- **React Router v6** — roteamento client-side
- **react-hot-toast** — notificações

## Estrutura

```
brevly/
├── server/          # API REST
│   ├── src/
│   │   ├── db/      # schema e conexão Drizzle
│   │   ├── routes/  # endpoints Fastify
│   │   └── storage/ # cliente R2
│   ├── drizzle/     # migrations
│   └── docker-compose.yml
└── web/             # SPA React
    └── src/
        ├── pages/       # Home, Redirect, NotFound
        ├── components/  # LinkCard
        ├── http/        # cliente axios
        └── utils/       # helpers (toast)
```

## Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- Conta no Cloudflare com bucket R2 configurado

## Configuração

### Back-end

1. Instale as dependências:
   ```bash
   cd server
   npm install
   ```

2. Crie o arquivo `.env`:
   ```env
   DATABASE_URL=postgresql://docker:docker@localhost:5432/brevly

   CLOUDFLARE_ACCOUNT_ID=seu_account_id
   CLOUDFLARE_ACCESS_KEY_ID=sua_access_key_id
   CLOUDFLARE_SECRET_ACCESS_KEY=sua_secret_key
   CLOUDFLARE_BUCKET=nome_do_bucket
   CLOUDFLARE_PUBLIC_URL=https://pub-xxx.r2.dev
   ```

3. Suba o banco de dados:
   ```bash
   docker compose up -d
   ```

4. Execute as migrations:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. Inicie o servidor:
   ```bash
   npm run dev
   ```

   O servidor estará disponível em `http://localhost:3333`.

### Front-end

1. Instale as dependências:
   ```bash
   cd web
   npm install
   ```

2. Crie o arquivo `.env`:
   ```env
   VITE_API_URL=http://localhost:3333
   VITE_FRONTEND_URL=http://localhost:5173
   ```

3. Inicie a aplicação:
   ```bash
   npm run dev
   ```

   A aplicação estará disponível em `http://localhost:5173`.

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/links` | Criar link |
| `GET` | `/links` | Listar links |
| `GET` | `/links/:shortUrl` | Buscar URL original |
| `DELETE` | `/links/:id` | Deletar link |
| `PATCH` | `/links/:id/access` | Incrementar acessos |
| `GET` | `/links/export` | Exportar CSV |
