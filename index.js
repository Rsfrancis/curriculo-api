require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const routes  = require('./src/routes');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (_, res) => {
  res.json({
    api: 'Currículo API',
    version: '1.0.0',
    status: 'online',
    endpoints: '/pessoas, /pessoas/:id/formacoes, /experiencias, /habilidades, /projetos, /certificacoes, /idiomas',
  });
});

app.use('/api', routes);

// 404
app.use((_, res) => res.status(404).json({ error: 'Rota não encontrada' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));

module.exports = app;
