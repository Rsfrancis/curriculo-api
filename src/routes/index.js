const router = require('express').Router();
const pc = require('../controllers/pessoasController');
const {
  formacoesController:      fc,
  experienciasController:   ec,
  habilidadesController:    hc,
  projetosController:       prc,
  certificacoesController:  cc,
  idiomasController:        ic,
} = require('../controllers/childControllers');

// ── Pessoas ──────────────────────────────────────────────────
router.get   ('/pessoas',              pc.getAll);
router.get   ('/pessoas/:id',          pc.getById);
router.get   ('/pessoas/:id/curriculo',pc.getCurriculo);
router.post  ('/pessoas',              pc.create);
router.put   ('/pessoas/:id',          pc.update);
router.delete('/pessoas/:id',          pc.remove);

// ── Formações ────────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/formacoes',     fc.getAll);
router.get   ('/pessoas/:pessoaId/formacoes/:id', fc.getById);
router.post  ('/pessoas/:pessoaId/formacoes',     fc.create);
router.put   ('/pessoas/:pessoaId/formacoes/:id', fc.update);
router.delete('/pessoas/:pessoaId/formacoes/:id', fc.remove);

// ── Experiências ─────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/experiencias',     ec.getAll);
router.get   ('/pessoas/:pessoaId/experiencias/:id', ec.getById);
router.post  ('/pessoas/:pessoaId/experiencias',     ec.create);
router.put   ('/pessoas/:pessoaId/experiencias/:id', ec.update);
router.delete('/pessoas/:pessoaId/experiencias/:id', ec.remove);

// ── Habilidades ──────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/habilidades',     hc.getAll);
router.get   ('/pessoas/:pessoaId/habilidades/:id', hc.getById);
router.post  ('/pessoas/:pessoaId/habilidades',     hc.create);
router.put   ('/pessoas/:pessoaId/habilidades/:id', hc.update);
router.delete('/pessoas/:pessoaId/habilidades/:id', hc.remove);

// ── Projetos ─────────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/projetos',     prc.getAll);
router.get   ('/pessoas/:pessoaId/projetos/:id', prc.getById);
router.post  ('/pessoas/:pessoaId/projetos',     prc.create);
router.put   ('/pessoas/:pessoaId/projetos/:id', prc.update);
router.delete('/pessoas/:pessoaId/projetos/:id', prc.remove);

// ── Certificações ────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/certificacoes',     cc.getAll);
router.get   ('/pessoas/:pessoaId/certificacoes/:id', cc.getById);
router.post  ('/pessoas/:pessoaId/certificacoes',     cc.create);
router.put   ('/pessoas/:pessoaId/certificacoes/:id', cc.update);
router.delete('/pessoas/:pessoaId/certificacoes/:id', cc.remove);

// ── Idiomas ──────────────────────────────────────────────────
router.get   ('/pessoas/:pessoaId/idiomas',     ic.getAll);
router.get   ('/pessoas/:pessoaId/idiomas/:id', ic.getById);
router.post  ('/pessoas/:pessoaId/idiomas',     ic.create);
router.put   ('/pessoas/:pessoaId/idiomas/:id', ic.update);
router.delete('/pessoas/:pessoaId/idiomas/:id', ic.remove);

module.exports = router;
