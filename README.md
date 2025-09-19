# 🛡️ Projeto Node.js JWT + Bcrypt

Projeto de autenticação usando **JWT** e **Bcrypt** com **Node.js** e **Express**.  
Permite registrar usuários, fazer login e acessar rota protegida com token.

---

## 📦 Estrutura do projeto

token_JWT/
│── server.js
│── routes/
│ └── user.routes.js
│── middleware/
│ └── auth.middleware.js

yaml
Copiar código

- `server.js` → inicia o servidor Express  
- `routes/user.routes.js` → rotas de registro, login e rota protegida  
- `middleware/auth.middleware.js` → middleware de autenticação JWT

---

## ⚙️ Pré-requisitos

- Node.js (v14+ recomendado)  
- Terminal / Prompt de Comando  
- [Opcional] Postman ou Insomnia para testar requisições

---

## 📥 Instalação

1. Abra o terminal na pasta do projeto:
```bash
cd /caminho/do/projeto/token_JWT
Instale as dependências:

bash
Copiar código
npm install express jsonwebtoken bcryptjs
🚀 Rodando o servidor
bash
Copiar código
node server.js
O servidor iniciará na porta 3000

Mensagem esperada:

yaml
Copiar código
Servidor rodando na porta 3000
📝 Rotas
1️⃣ Registrar usuário
POST /api/register

Body (JSON):

json
Copiar código
{
  "username": "isa",
  "password": "123456"
}
Resposta esperada:

json
Copiar código
{
  "message": "Usuário registrado com sucesso"
}
2️⃣ Login
POST /api/login

Body (JSON):

json
Copiar código
{
  "username": "isa",
  "password": "123456"
}
Resposta esperada:

json
Copiar código
{
  "token": "<seuTokenJWT>"
}
💡 Guarde o token para acessar a rota protegida.

3️⃣ Rota protegida
GET /api/profile

Header:

makefile
Copiar código
Authorization: <seuTokenJWT>
Resposta esperada:

json
Copiar código
{
  "message": "Bem-vindo isa"
}
🖥️ Testando com curl (opcional)
Registrar usuário:

bash
Copiar código
curl -X POST http://localhost:3000/api/register \
-H "Content-Type: application/json" \
-d '{"username":"isa","password":"123456"}'
Login:

bash
Copiar código
curl -X POST http://localhost:3000/api/login \
-H "Content-Type: application/json" \
-d '{"username":"isa","password":"123456"}'
Rota protegida:

bash
Copiar código
curl -X GET http://localhost:3000/api/profile \
-H "Authorization: <TOKEN>"
⚠️ Observações
O banco de dados é em memória → todos os usuários desaparecem ao reiniciar o servidor.

Para produção, use um banco de dados real (MongoDB, PostgreSQL etc.)

Nunca exponha a chave secreta do JWT em código aberto; use variáveis de ambiente.

yaml
Copiar código

---

Se você quiser, Isa, eu posso criar **uma versão ainda mais bonita** com **badges, cores e emojis de GitHub**, pronta para colocar direto no repositório.  

Quer que eu faça isso?