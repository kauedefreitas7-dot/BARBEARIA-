# Barbearia Elite

Sistema SaaS para gerenciamento de barbearia — agendamentos, equipe, serviços e controle de acesso.

## Estrutura do Projeto

```
/
├── backend/          # Express.js API (Node.js)
│   ├── src/
│   │   ├── server.js
│   │   ├── routes.js
│   │   ├── prisma.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── barberController.js
│   │   │   ├── serviceController.js
│   │   │   └── appointmentController.js
│   │   └── middleware/
│   │       └── auth.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env.example
│   └── package.json
├── frontend/         # React + Vite app
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── pages/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── context/
│   │   └── services/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── package.json      # Monorepo root
```

## Variáveis de Ambiente (Backend)

Copie `backend/.env.example` para `backend/.env` e preencha:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/barbearia"
JWT_SECRET="sua_chave_secreta"
PORT=3333
```

## Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Rodar backend
npm run dev:backend

# Rodar frontend
npm run dev:frontend
```

## Deploy no Railway

O Railway detecta automaticamente o backend como um projeto Node.js. Configure as variáveis de ambiente `DATABASE_URL`, `JWT_SECRET` e `PORT` no painel do Railway. O comando de start é `npm run start` (executa `node src/server.js` no workspace `backend`).

Antes do primeiro deploy, rode as migrations do Prisma:

```bash
cd backend && npx prisma migrate deploy
```
