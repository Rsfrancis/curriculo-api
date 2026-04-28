/**
 * Cria um conjunto de handlers CRUD para entidades filhas de pessoas.
 * @param {string} table - Nome da tabela
 * @param {string[]} fields - Campos (excluindo id e pessoa_id)
 * @param {string[]} required - Campos obrigatórios
 */
const makeController = (table, fields, required = []) => {
  const pool = require('../db');

  const cols    = fields.join(', ');
  const params  = fields.map((_, i) => `$${i + 1}`).join(', ');
  const updates = fields.map((f, i) => `${f}=$${i + 1}`).join(', ');

  // GET /pessoas/:pessoaId/<table>
  const getAll = async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} WHERE pessoa_id=$1 ORDER BY id`,
        [req.params.pessoaId]
      );
      res.json(rows);
    } catch (e) { res.status(500).json({ error: e.message }); }
  };

  // GET /pessoas/:pessoaId/<table>/:id
  const getById = async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} WHERE id=$1 AND pessoa_id=$2`,
        [req.params.id, req.params.pessoaId]
      );
      if (!rows.length) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json(rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  };

  // POST /pessoas/:pessoaId/<table>
  const create = async (req, res) => {
    for (const f of required) {
      if (!req.body[f]) return res.status(400).json({ error: `${f} é obrigatório` });
    }
    const values = fields.map(f => req.body[f] ?? null);
    try {
      const { rows } = await pool.query(
        `INSERT INTO ${table} (pessoa_id, ${cols}) VALUES ($${fields.length + 1}, ${params}) RETURNING *`,
        [...values, req.params.pessoaId]
      );
      res.status(201).json(rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  };

  // PUT /pessoas/:pessoaId/<table>/:id
  const update = async (req, res) => {
    const values = fields.map(f => req.body[f] ?? null);
    try {
      const { rows } = await pool.query(
        `UPDATE ${table} SET ${updates} WHERE id=$${fields.length + 1} AND pessoa_id=$${fields.length + 2} RETURNING *`,
        [...values, req.params.id, req.params.pessoaId]
      );
      if (!rows.length) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json(rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  };

  // DELETE /pessoas/:pessoaId/<table>/:id
  const remove = async (req, res) => {
    try {
      const { rows } = await pool.query(
        `DELETE FROM ${table} WHERE id=$1 AND pessoa_id=$2 RETURNING id`,
        [req.params.id, req.params.pessoaId]
      );
      if (!rows.length) return res.status(404).json({ error: 'Registro não encontrado' });
      res.json({ message: 'Removido com sucesso', id: rows[0].id });
    } catch (e) { res.status(500).json({ error: e.message }); }
  };

  return { getAll, getById, create, update, remove };
};

module.exports = makeController;
