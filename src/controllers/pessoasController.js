const pool = require('../db');

// GET /pessoas
const getAll = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM pessoas ORDER BY id');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET /pessoas/:id
const getById = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM pessoas WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Pessoa não encontrada' });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET /pessoas/:id/curriculo  (currículo completo)
const getCurriculo = async (req, res) => {
  const id = req.params.id;
  try {
    const pessoa      = await pool.query('SELECT * FROM pessoas WHERE id=$1', [id]);
    if (!pessoa.rows.length) return res.status(404).json({ error: 'Pessoa não encontrada' });

    const [formacoes, experiencias, habilidades, projetos, certificacoes, idiomas] = await Promise.all([
      pool.query('SELECT * FROM formacoes WHERE pessoa_id=$1 ORDER BY inicio DESC', [id]),
      pool.query('SELECT * FROM experiencias WHERE pessoa_id=$1 ORDER BY inicio DESC', [id]),
      pool.query('SELECT * FROM habilidades WHERE pessoa_id=$1', [id]),
      pool.query('SELECT * FROM projetos WHERE pessoa_id=$1 ORDER BY inicio DESC', [id]),
      pool.query('SELECT * FROM certificacoes WHERE pessoa_id=$1 ORDER BY data_emissao DESC', [id]),
      pool.query('SELECT * FROM idiomas WHERE pessoa_id=$1', [id]),
    ]);

    res.json({
      ...pessoa.rows[0],
      formacoes:     formacoes.rows,
      experiencias:  experiencias.rows,
      habilidades:   habilidades.rows,
      projetos:      projetos.rows,
      certificacoes: certificacoes.rows,
      idiomas:       idiomas.rows,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// POST /pessoas
const create = async (req, res) => {
  const { nome, email, telefone, linkedin, github, resumo } = req.body;
  if (!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatórios' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO pessoas (nome,email,telefone,linkedin,github,resumo)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [nome, email, telefone, linkedin, github, resumo]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// PUT /pessoas/:id
const update = async (req, res) => {
  const { nome, email, telefone, linkedin, github, resumo } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE pessoas SET nome=$1,email=$2,telefone=$3,linkedin=$4,github=$5,resumo=$6
       WHERE id=$7 RETURNING *`,
      [nome, email, telefone, linkedin, github, resumo, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Pessoa não encontrada' });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DELETE /pessoas/:id
const remove = async (req, res) => {
  try {
    const { rows } = await pool.query('DELETE FROM pessoas WHERE id=$1 RETURNING id', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Pessoa não encontrada' });
    res.json({ message: 'Pessoa removida', id: rows[0].id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

module.exports = { getAll, getById, getCurriculo, create, update, remove };
