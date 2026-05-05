cat > README.md << 'EOF'
# Currículo API

API REST construída com **Express.js + PostgreSQL (NeonDB)** para gerenciar currículos.

## Entidades e Relacionamentos

- **pessoas** → formacoes, experiencias, habilidades, projetos, certificacoes, idiomas
- Todas as tabelas filhas possuem `ON DELETE CASCADE`

## Como rodar

```bash
npm install
cp .env.example .env
# Edite .env com sua DATABASE_URL do NeonDB
npm run db:init
npm start
```

## Endpoints

Prefixo: `/api`

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/pessoas` | Lista todas as pessoas |
| GET | `/pessoas/:id` | Busca por ID |
| GET | `/pessoas/:id/curriculo` | Currículo completo |
| POST | `/pessoas` | Cria pessoa |
| PUT | `/pessoas/:id` | Atualiza pessoa |
| DELETE | `/pessoas/:id` | Remove pessoa |

O mesmo padrão se repete para: `formacoes`, `experiencias`, `habilidades`, `projetos`, `certificacoes`, `idiomas`

## Tecnologias

- Node.js + Express
- PostgreSQL (NeonDB)
- Deploy: Vercel
EOF