# 📄 Currículo API

API REST completa construída com **Express.js + PostgreSQL (NeonDB)** para gerenciar currículos.

## 🗂️ Entidades e Relacionamentos

```
pessoas (1)
  ├── formacoes       (N) – FK: pessoa_id
  ├── experiencias    (N) – FK: pessoa_id
  ├── habilidades     (N) – FK: pessoa_id
  ├── projetos        (N) – FK: pessoa_id
  ├── certificacoes   (N) – FK: pessoa_id
  └── idiomas         (N) – FK: pessoa_id
```

Todas as tabelas filhas possuem `ON DELETE CASCADE` — ao remover uma pessoa, todos os dados relacionados são removidos automaticamente.

---

## 🚀 Como rodar localmente

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/curriculo-api.git
cd curriculo-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o `.env`
```bash
cp .env.example .env
# Edite .env com a sua DATABASE_URL do NeonDB
```

### 4. Inicialize o banco de dados
```bash
npm run db:init
```

### 5. Inicie o servidor
```bash
npm start          # produção
npm run dev        # desenvolvimento (hot reload)
```

---

## 🌐 Deploy no Vercel

1. Faça push para o GitHub
2. Importe o repositório no [vercel.com](https://vercel.com)
3. Adicione a variável de ambiente `DATABASE_URL` nas configurações do projeto
4. O arquivo `vercel.json` já está configurado — clique em **Deploy**

---

## 📬 Endpoints

> Prefixo: `/api`

### Pessoas
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/pessoas` | Lista todas as pessoas |
| GET | `/pessoas/:id` | Busca pessoa por ID |
| GET | `/pessoas/:id/curriculo` | Currículo completo (todos os relacionamentos) |
| POST | `/pessoas` | Cria nova pessoa |
| PUT | `/pessoas/:id` | Atualiza pessoa |
| DELETE | `/pessoas/:id` | Remove pessoa e dados relacionados |

### Entidades filhas (mesmo padrão para todas)

Substituir `{entidade}` por: `formacoes`, `experiencias`, `habilidades`, `projetos`, `certificacoes`, `idiomas`

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/pessoas/:pessoaId/{entidade}` | Lista registros da pessoa |
| GET | `/pessoas/:pessoaId/{entidade}/:id` | Busca registro por ID |
| POST | `/pessoas/:pessoaId/{entidade}` | Cria registro |
| PUT | `/pessoas/:pessoaId/{entidade}/:id` | Atualiza registro |
| DELETE | `/pessoas/:pessoaId/{entidade}/:id` | Remove registro |

---

## 📁 Estrutura do Projeto

```
curriculo-api/
├── index.js                          # Entry point Express
├── vercel.json                       # Config deploy Vercel
├── package.json
├── .env.example
├── CurriculoAPI.postman_collection.json
└── src/
    ├── db/
    │   ├── index.js                  # Pool PostgreSQL
    │   ├── schema.sql                # Schema + seed (2 pessoas)
    │   └── init.js                   # Script de inicialização
    ├── controllers/
    │   ├── pessoasController.js      # CRUD completo + currículo
    │   ├── makeController.js         # Factory para entidades filhas
    │   └── childControllers.js       # Instâncias dos controllers
    └── routes/
        └── index.js                  # Todas as rotas
```

---

## 🧪 Testando com Postman

1. Importe o arquivo `CurriculoAPI.postman_collection.json` no Postman
2. Ajuste a variável `baseUrl` para apontar para o seu servidor (local ou Vercel)
3. Use `pessoaId` e `registroId` para navegar entre os registros

### Variáveis da coleção
| Variável | Valor padrão | Descrição |
|----------|-------------|-----------|
| `baseUrl` | `https://seu-projeto.vercel.app/api` | URL base da API |
| `pessoaId` | `1` | ID da pessoa (Ana Lima) |
| `registroId` | `1` | ID do registro filho |

---

## 🗃️ Dados pré-cadastrados

### Pessoa 1 – Ana Lima
- Desenvolvedora Full-Stack (Accenture, Grupo Boticário)
- UFPE – Ciência da Computação + MBA FIAP
- Habilidades: Node.js, React, TypeScript, PostgreSQL, Docker
- Certificação AWS Developer Associate

### Pessoa 2 – Carlos Mendes
- Engenheiro de Dados (Totvs, Stone Pagamentos)
- UNICAP – Sistemas de Informação + Deep Learning (Coursera)
- Habilidades: Python, Spark, SQL, Power BI, Airflow
- Certificação Google Professional Data Engineer
