# Certify Backend

Este é o backend do projeto Certify, usando Node.js, TypeScript, Express e MongoDB.

---

## Pré-requisitos

- Node.js >= 18
- npm >= 9
- MongoDB (local ou remoto)

---

## Como configurar

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd certify-backend
Instale as dependências:

npm install
Crie um arquivo .env baseado no .env.example:

PORT=3333
MONGO_URI=mongodb://SEU_USUARIO:SEU_SENHA@host:porta/banco
JWT_SECRET=SEU_SEGREDO
Substitua os valores de MONGO_URI e JWT_SECRET pelo seu ambiente.

Rode o servidor em modo desenvolvimento:

npm run dev
O backend estará rodando em http://localhost:3333.