# E-commerce Full Stack

Este é um projeto de e-commerce completo com backend em Node.js/Express e frontend em React/TypeScript.

## 🏗️ Arquitetura do Projeto

- **Backend**: Node.js + Express + TypeScript + SQLite + Knex.js
- **Frontend**: React + TypeScript + Vite + Zustand
- **Banco de Dados**: SQLite (arquivo local)

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (vem com o Node.js)
- [Git](https://git-scm.com/)

## 🚀 Configuração e Execução

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd e-commerce
```

### 2. Configuração do Backend

#### 2.1. Instalar dependências

```bash
cd backend
npm install
```

#### 2.2. Configurar variáveis de ambiente

Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:

```env
PORT=3000
DB_FILE=./database.sqlite
JWT_SECRET=sua_chave_secreta_jwt_aqui
```

**⚠️ Importante**: Substitua `sua_chave_secreta_jwt_aqui` por uma string aleatória e segura para produção.

#### 2.3. Configurar o banco de dados

Execute as migrações para criar as tabelas:

```bash
npm run migrate
```

Execute os seeds para popular o banco com dados iniciais:

```bash
npm run seed
```

#### 2.4. Executar o backend

Para desenvolvimento (com hot reload):

```bash
npm run dev
```

Para produção:

```bash
npm run build
npm start
```

O backend estará rodando em `http://localhost:3000`

### 3. Configuração do Frontend

#### 3.1. Instalar dependências

```bash
cd ../front-end
npm install
```

#### 3.2. Executar o frontend

Para desenvolvimento:

```bash
npm run dev
```

Para produção:

```bash
npm run build
npm run preview
```

O frontend estará rodando em `http://localhost:5173`

## 🗄️ Estrutura do Banco de Dados

O projeto utiliza SQLite com as seguintes tabelas:

- **users**: Usuários do sistema
- **products**: Produtos disponíveis
- **carts**: Carrinhos de compra
- **cart_items**: Itens nos carrinhos

## 📁 Estrutura do Projeto

```
e-commerce/
├── backend/                 # API Backend
│   ├── src/
│   │   ├── routes/         # Rotas da API
│   │   ├── middleware/     # Middlewares
│   │   └── db.ts          # Configuração do banco
│   ├── migrations/         # Migrações do banco
│   ├── seeds/             # Dados iniciais
│   └── database.sqlite    # Banco de dados SQLite
├── front-end/             # Aplicação React
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── lib/           # Utilitários e configurações
│   │   └── types.ts       # Tipos TypeScript
│   └── public/            # Arquivos estáticos
└── README.md
```

## 🔧 Scripts Disponíveis

### Backend

- `npm run dev`: Executa o servidor em modo desenvolvimento
- `npm run build`: Compila o TypeScript para JavaScript
- `npm start`: Executa o servidor em modo produção
- `npm run migrate`: Executa as migrações do banco
- `npm run rollback`: Reverte a última migração
- `npm run seed`: Executa os seeds do banco

### Frontend

- `npm run dev`: Executa o servidor de desenvolvimento
- `npm run build`: Compila a aplicação para produção
- `npm run preview`: Visualiza a build de produção
- `npm run lint`: Executa o linter

## 🌐 Endpoints da API

### Autenticação

- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Login do usuário

### Produtos

- `GET /api/products` - Listar produtos
- `GET /api/products/:id` - Buscar produto por ID

### Carrinho

- `GET /api/cart` - Obter carrinho do usuário
- `POST /api/cart/add` - Adicionar item ao carrinho
- `PUT /api/cart/update` - Atualizar quantidade do item
- `DELETE /api/cart/remove/:productId` - Remover item do carrinho

## 🐛 Solução de Problemas

### Backend não inicia

- Verifique se a porta 3000 está disponível
- Certifique-se de que o arquivo `.env` existe e está configurado corretamente
- Execute `npm run migrate` para criar as tabelas

### Frontend não conecta com o backend

- Verifique se o backend está rodando na porta 3000
- Confirme se o proxy está configurado corretamente no `vite.config.ts`

### Problemas com o banco de dados

- Delete o arquivo `database.sqlite` e execute `npm run migrate` novamente
- Execute `npm run seed` para popular com dados iniciais

## 📝 Notas de Desenvolvimento

- O projeto utiliza TypeScript em ambos os lados
- O frontend está configurado com proxy para o backend durante o desenvolvimento
- O banco SQLite é criado automaticamente na primeira execução
- As migrações devem ser executadas sempre que houver mudanças no schema

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.
