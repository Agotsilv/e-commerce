# API - Produtos e Carrinho (Express + TypeScript + SQLite)

## Requisitos

- Node.js 18+
- npm 9+

## Tecnologias

- Express 5, TypeScript, CORS
- JWT (jsonwebtoken)
- Validação (express-validator)
- Criptografia de senhas (bcryptjs)
- Knex + SQLite (arquivo `database.sqlite`)

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env` a partir do exemplo:

```bash
copy .env.example .env
```

No Linux/macOS use `cp .env.example .env`.

3. Execute as migrações para criar as tabelas:

```bash
npm run migrate
```

4. (Opcional) Popule a base com produtos de exemplo:

```bash
npm run seed
```

## Execução

- Desenvolvimento (hot reload):

```bash
npm run dev
```

A API ficará em `http://localhost:3000` (ou porta definida em `PORT`).

- Produção (build + start):

```bash
npm run build
npm start
```

## Variáveis de Ambiente

Veja `.env.example`.

- `JWT_SECRET`: segredo para assinar tokens JWT.
- `DB_FILE`: caminho do arquivo SQLite. Ex.: `./database.sqlite`.
- `PORT`: porta do servidor. Ex.: `3000`.

## Endpoints

- Autenticação
  - POST `/api/auth/register` — body: `{ name, email, password }`
  - POST `/api/auth/login` — body: `{ email, password }` → retorna `{ token }`
- Produtos
  - GET `/api/products?page=1&limit=10` — paginação
  - GET `/api/products/search?q=termo` — busca por nome/código
- Carrinho (requer `Authorization: Bearer <token>`)
  - GET `/api/cart` — lista itens
  - POST `/api/cart` — body: `{ productId, quantity? }`
  - PUT `/api/cart/:id` — body: `{ quantity }`
  - DELETE `/api/cart/:id`

## Testes rápidos (curl)

```bash
# Registro
curl -s -X POST http://localhost:3000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}'

# Login (guarde o token)
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"alice@example.com","password":"secret123"}' | jq -r .data.token)

echo $TOKEN

# Produtos
curl -s http://localhost:3000/api/products
curl -s 'http://localhost:3000/api/products/search?q=fone'

# Carrinho
curl -s -X GET http://localhost:3000/api/cart -H "Authorization: Bearer $TOKEN"

curl -s -X POST http://localhost:3000/api/cart \
  -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" \
  -d '{"productId":1,"quantity":2}'

# Atualizar quantidade
curl -s -X PUT http://localhost:3000/api/cart/1 \
  -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" \
  -d '{"quantity":3}'

# Remover item
curl -s -X DELETE http://localhost:3000/api/cart/1 -H "Authorization: Bearer $TOKEN"
```

## Estrutura principal

```
src/
  index.ts
  db.ts
  routes/
    auth.ts
    products.ts
    cart.ts
  middleware/
    auth.ts
    error.ts
migrations/
seeds/
knexfile.js
```

## Observações

- O SQLite usa um arquivo local; para resetar, remova `database.sqlite` e rode `npm run migrate && npm run seed`.
- Status HTTP e respostas seguem o formato `{ success, data?|error? }`.
