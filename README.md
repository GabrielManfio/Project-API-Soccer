# ⚽ Recreating Champions League API

API desenvolvida com Node.js, Express e TypeScript inspirada no universo do futebol, permitindo gerenciamento de jogadores e clubes.

O projeto foi criado com foco em praticar conceitos fundamentais de desenvolvimento back-end e construção de APIs REST.

---

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- TypeScript
- Thunder Client

---

## 📂 Estrutura do projeto

```bash
src
├── controllers
├── data
├── models
├── repositories
├── routes
├── services
├── utils
```

O projeto segue uma arquitetura em camadas para melhorar organização, manutenção e separação de responsabilidades.

---

## ⚙️ Funcionalidades

### Jogadores
- Listar jogadores
- Buscar jogador por ID
- Criar jogador
- Atualizar estatísticas do jogador
- Deletar jogador

### Clubes
- Listar clubes

---

## 📌 Conceitos praticados

- Construção de APIs REST
- CRUD completo
- Rotas HTTP
- Arquitetura em camadas
- Manipulação de dados
- Tipagem com TypeScript
- Separação de responsabilidades
- Organização de projeto back-end

---

## 🔥 Rotas da API

### Players

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/players` | Lista todos os jogadores |
| GET | `/api/players/:id` | Busca jogador por ID |
| POST | `/api/players` | Cria um jogador |
| PATCH | `/api/players/:id` | Atualiza estatísticas |
| DELETE | `/api/players/:id` | Remove jogador |

### Clubs

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/clubs` | Lista todos os clubes |

---

## ▶️ Como executar o projeto

### Clone o repositório

```bash
git clone <url-do-repositorio>
```

### Acesse a pasta do projeto

```bash
cd recreating-champions-league-api
```

### Instale as dependências

```bash
npm install
```

### Execute o projeto

```bash
npm run dev
```

Servidor rodando em:

```bash
http://localhost:2020
```

---

## 🧪 Testes

Os testes das rotas foram realizados utilizando o Thunder Client diretamente no VS Code.

---

## 📚 Objetivo do projeto

Este projeto foi desenvolvido com foco em aprendizado prático de desenvolvimento back-end utilizando Node.js e TypeScript, reforçando conceitos importantes de estruturação de APIs e organização de código.

---

## 👨‍💻 Autor

Gabriel Manfio

- GitHub: https://github.com/GabrielManfio
- LinkedIn: https://www.linkedin.com/in/gabrielmanfio/