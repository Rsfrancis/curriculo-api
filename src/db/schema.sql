-- ============================================================
--  SCHEMA: Currículo API
-- ============================================================

CREATE TABLE IF NOT EXISTS pessoas (
  id        SERIAL PRIMARY KEY,
  nome      VARCHAR(120) NOT NULL,
  email     VARCHAR(120) UNIQUE NOT NULL,
  telefone  VARCHAR(30),
  linkedin  VARCHAR(200),
  github    VARCHAR(200),
  resumo    TEXT,
  criado_em TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS formacoes (
  id           SERIAL PRIMARY KEY,
  pessoa_id    INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  instituicao  VARCHAR(150) NOT NULL,
  curso        VARCHAR(150) NOT NULL,
  grau         VARCHAR(60),          -- Bacharelado, Técnico, MBA …
  inicio       DATE,
  termino      DATE,
  em_andamento BOOLEAN DEFAULT FALSE,
  descricao    TEXT
);

CREATE TABLE IF NOT EXISTS experiencias (
  id           SERIAL PRIMARY KEY,
  pessoa_id    INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  empresa      VARCHAR(150) NOT NULL,
  cargo        VARCHAR(120) NOT NULL,
  inicio       DATE,
  termino      DATE,
  atual        BOOLEAN DEFAULT FALSE,
  descricao    TEXT
);

CREATE TABLE IF NOT EXISTS habilidades (
  id        SERIAL PRIMARY KEY,
  pessoa_id INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  nome      VARCHAR(100) NOT NULL,
  nivel     VARCHAR(40),    -- Básico / Intermediário / Avançado
  categoria VARCHAR(80)     -- Linguagem, Framework, Ferramenta …
);

CREATE TABLE IF NOT EXISTS projetos (
  id          SERIAL PRIMARY KEY,
  pessoa_id   INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  titulo      VARCHAR(150) NOT NULL,
  descricao   TEXT,
  url         VARCHAR(200),
  tecnologias TEXT,           -- lista separada por vírgula
  inicio      DATE,
  termino     DATE
);

CREATE TABLE IF NOT EXISTS certificacoes (
  id           SERIAL PRIMARY KEY,
  pessoa_id    INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  nome         VARCHAR(150) NOT NULL,
  emissor      VARCHAR(120),
  data_emissao DATE,
  validade     DATE,
  credencial   VARCHAR(200)   -- URL ou código
);

CREATE TABLE IF NOT EXISTS idiomas (
  id        SERIAL PRIMARY KEY,
  pessoa_id INTEGER NOT NULL REFERENCES pessoas(id) ON DELETE CASCADE,
  idioma    VARCHAR(80) NOT NULL,
  nivel     VARCHAR(60)   -- Básico / Intermediário / Fluente / Nativo
);

-- ============================================================
--  SEED: Pessoa 1 – Ana Lima
-- ============================================================
INSERT INTO pessoas (nome, email, telefone, linkedin, github, resumo) VALUES
('Ana Lima',
 'ana.lima@email.com',
 '+55 81 99999-1111',
 'linkedin.com/in/analima',
 'github.com/analima',
 'Desenvolvedora Full-Stack com 5 anos de experiência em aplicações web escaláveis. Apaixonada por código limpo e boas práticas de engenharia de software.')
ON CONFLICT (email) DO NOTHING;

INSERT INTO formacoes (pessoa_id, instituicao, curso, grau, inicio, termino, em_andamento, descricao)
SELECT id, 'UFPE', 'Ciência da Computação', 'Bacharelado', '2016-03-01', '2020-12-01', FALSE,
       'Foco em algoritmos, estruturas de dados e engenharia de software.'
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO formacoes (pessoa_id, instituicao, curso, grau, inicio, termino, em_andamento)
SELECT id, 'FIAP', 'MBA em Arquitetura de Software', 'MBA', '2022-02-01', NULL, TRUE
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO experiencias (pessoa_id, empresa, cargo, inicio, termino, atual, descricao)
SELECT id, 'Accenture', 'Desenvolvedora Full-Stack', '2020-03-01', '2022-12-31', FALSE,
       'Desenvolvimento de microsserviços com Node.js e React. Integração com APIs de pagamento.'
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO experiencias (pessoa_id, empresa, cargo, inicio, atual, descricao)
SELECT id, 'Grupo Boticário', 'Software Engineer', '2023-01-01', TRUE,
       'Liderança técnica de squad. Arquitetura de soluções cloud-native na AWS.'
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO habilidades (pessoa_id, nome, nivel, categoria) VALUES
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'Node.js',    'Avançado',       'Backend'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'React',      'Avançado',       'Frontend'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'PostgreSQL', 'Intermediário',  'Banco de Dados'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'Docker',     'Intermediário',  'DevOps'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'TypeScript', 'Avançado',       'Linguagem')
ON CONFLICT DO NOTHING;

INSERT INTO projetos (pessoa_id, titulo, descricao, url, tecnologias, inicio, termino)
SELECT id,
       'E-commerce Recife',
       'Plataforma de vendas online para pequenos comerciantes do Recife.',
       'github.com/analima/ecommerce-recife',
       'Node.js, React, PostgreSQL, Stripe',
       '2021-05-01', '2021-11-01'
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO certificacoes (pessoa_id, nome, emissor, data_emissao, credencial)
SELECT id, 'AWS Certified Developer – Associate', 'Amazon Web Services', '2023-06-15',
       'https://aws.amazon.com/verification/ABCD1234'
FROM pessoas WHERE email = 'ana.lima@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO idiomas (pessoa_id, idioma, nivel) VALUES
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'Português', 'Nativo'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'Inglês',    'Fluente'),
((SELECT id FROM pessoas WHERE email='ana.lima@email.com'), 'Espanhol',  'Intermediário')
ON CONFLICT DO NOTHING;

-- ============================================================
--  SEED: Pessoa 2 – Carlos Mendes
-- ============================================================
INSERT INTO pessoas (nome, email, telefone, linkedin, github, resumo) VALUES
('Carlos Mendes',
 'carlos.mendes@email.com',
 '+55 81 98888-2222',
 'linkedin.com/in/carlosmendes',
 'github.com/carlosmendes',
 'Engenheiro de Dados com 4 anos de experiência em pipelines de dados, analytics e machine learning. Entusiasta de open-source e cultura data-driven.')
ON CONFLICT (email) DO NOTHING;

INSERT INTO formacoes (pessoa_id, instituicao, curso, grau, inicio, termino, em_andamento)
SELECT id, 'UNICAP', 'Sistemas de Informação', 'Bacharelado', '2015-08-01', '2019-07-01', FALSE
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO formacoes (pessoa_id, instituicao, curso, grau, inicio, termino, em_andamento, descricao)
SELECT id, 'Coursera / deeplearning.ai', 'Deep Learning Specialization', 'Especialização', '2020-01-01', '2020-08-01', FALSE,
       'Cinco cursos cobrindo redes neurais, CNN, RNN e estratégias de ML.'
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO experiencias (pessoa_id, empresa, cargo, inicio, termino, atual, descricao)
SELECT id, 'Totvs', 'Analista de BI', '2019-08-01', '2021-06-30', FALSE,
       'Construção de dashboards no Power BI. ETL com SSIS e Python.'
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO experiencias (pessoa_id, empresa, cargo, inicio, atual, descricao)
SELECT id, 'Stone Pagamentos', 'Data Engineer', '2021-07-01', TRUE,
       'Pipelines de dados com Apache Spark e Airflow. Data lake na GCP.'
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO habilidades (pessoa_id, nome, nivel, categoria) VALUES
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Python',       'Avançado',      'Linguagem'),
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Apache Spark', 'Avançado',      'Big Data'),
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'SQL',          'Avançado',      'Banco de Dados'),
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Power BI',     'Intermediário', 'Visualização'),
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Airflow',      'Intermediário', 'Orquestração')
ON CONFLICT DO NOTHING;

INSERT INTO projetos (pessoa_id, titulo, descricao, url, tecnologias, inicio, termino)
SELECT id,
       'Pipeline de Vendas Real-Time',
       'Pipeline de streaming de dados de PDV para analytics em tempo real.',
       'github.com/carlosmendes/pipeline-vendas',
       'Apache Kafka, Spark Streaming, BigQuery, Looker',
       '2022-03-01', '2022-09-01'
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO certificacoes (pessoa_id, nome, emissor, data_emissao, credencial)
SELECT id, 'Google Professional Data Engineer', 'Google Cloud', '2022-11-10',
       'https://www.credential.net/CARLOS-GCP-DE'
FROM pessoas WHERE email = 'carlos.mendes@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO idiomas (pessoa_id, idioma, nivel) VALUES
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Português', 'Nativo'),
((SELECT id FROM pessoas WHERE email='carlos.mendes@email.com'), 'Inglês',    'Intermediário')
ON CONFLICT DO NOTHING;
