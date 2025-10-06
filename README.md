
---

# ⚙️ Projeto Backend - Alunos API

Este projeto é uma **API REST** construída com **Express.js** e **MongoDB (via Mongoose)**, permitindo o cadastro e listagem de alunos tanto em **banco de dados** quanto em **arquivo local**.

---

## 📦 Tecnologias Utilizadas

* **Node.js** (v18+)
* **Express.js** – framework web rápido e minimalista
* **Mongoose** – ODM para MongoDB
* **dotenv** – gerenciamento de variáveis de ambiente
* **CORS** – integração entre diferentes origens
* **Nodemon** – recarregamento automático em desenvolvimento

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

* **Node.js** versão **18 ou superior**
* **npm** (instalado junto com o Node)
* Um banco de dados **MongoDB** (local ou em nuvem, ex: [MongoDB Atlas](https://www.mongodb.com/atlas))

---

## 🧩 Instalação

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/CamiloMeassiMacoris/omnis-teste-backend.git
   ```

2. **Acesse o diretório do projeto:**

   ```bash
   cd omnis-teste-backend
   ```

3. **Crie o arquivo `.env`:**
   Copie o conteúdo do arquivo `env-example` e renomeie para `.env`:

   ```bash
   cp env-example .env
   ```

   Em seguida, edite o arquivo `.env` e preencha com suas credenciais:

   ```env
   PORT=3001
   MONGO_URI=sua_string_de_conexao_do_mongodb
   ```

4. **Instale as dependências:**

   ```bash
   npm install
   ```

---

## 🚀 Executando o Projeto

### Ambiente de desenvolvimento

Para iniciar o servidor com **nodemon** (recarga automática):

```bash
npm run dev
```

A API estará disponível em:
👉 [http://localhost:3001](http://localhost:3001)

---

## 🧱 Estrutura de Pastas

```bash
backendTeste/
├── env-example           # Exemplo de variáveis de ambiente
├── package.json          # Dependências e scripts
├── server.js             # Ponto de entrada do servidor
├── config/
│   ├── db.js             # Conexão com o banco de dados
│   └── env.js            # Configuração das variáveis de ambiente
├── controllers/
│   └── alunoController.js # Lógica de negócio (CRUD de alunos)
├── models/
│   └── aluno.js          # Modelo Mongoose do aluno
└── routes/
    └── alunoRoutes.js    # Rotas da API
```

---

## 🌐 Endpoints Disponíveis

| Método   | Rota                  | Descrição                                         |
| -------- | --------------------- | ------------------------------------------------- |
| **POST** | `/aluno/cadastrar-db` | Cadastra um aluno no **MongoDB**                  |
| **GET**  | `/aluno/listar-db`    | Lista todos os alunos do **MongoDB**              |
| **POST** | `/aluno/cadastrar`    | Grava um aluno em **arquivo local (alunos.json)** |
| **GET**  | `/aluno/listar`       | Lista os alunos gravados no **arquivo local**     |

---

## 🧪 Testando a API

Você pode testar as rotas com **Postman**, **Insomnia** ou **curl**.
Aqui estão exemplos prontos de requisições:

### 📁 Cadastrar aluno em arquivo

```bash
curl -X POST http://localhost:3001/aluno/cadastrar \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria","email":"maria@example.com","dataNascimento":"2000-01-01","matricula":"20251234"}'
```

### 📄 Listar alunos do arquivo

```bash
curl http://localhost:3001/aluno/listar
```

### 🗄️ Cadastrar aluno no banco de dados

```bash
curl -X POST http://localhost:3001/aluno/cadastrar-db \
  -H "Content-Type: application/json" \
  -d '{"nome":"João","email":"joao@example.com","dataNascimento":"1999-05-10","matricula":"20251111"}'
```

### 📊 Listar alunos do banco de dados

```bash
curl http://localhost:3001/aluno/listar-db
```

---

## 💡 Observações

* Caso o arquivo `alunos.json` não exista, ele será criado automaticamente.
* Os cadastros no **banco** e no **arquivo local** são **independentes**.
* O servidor conecta automaticamente ao MongoDB ao iniciar.

---