const make = require('./makeController');

const formacoesController = make(
  'formacoes',
  ['instituicao','curso','grau','inicio','termino','em_andamento','descricao'],
  ['instituicao','curso']
);

const experienciasController = make(
  'experiencias',
  ['empresa','cargo','inicio','termino','atual','descricao'],
  ['empresa','cargo']
);

const habilidadesController = make(
  'habilidades',
  ['nome','nivel','categoria'],
  ['nome']
);

const projetosController = make(
  'projetos',
  ['titulo','descricao','url','tecnologias','inicio','termino'],
  ['titulo']
);

const certificacoesController = make(
  'certificacoes',
  ['nome','emissor','data_emissao','validade','credencial'],
  ['nome']
);

const idiomasController = make(
  'idiomas',
  ['idioma','nivel'],
  ['idioma']
);

module.exports = {
  formacoesController,
  experienciasController,
  habilidadesController,
  projetosController,
  certificacoesController,
  idiomasController,
};
