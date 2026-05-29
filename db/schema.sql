CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    sigla TEXT NOT NULL UNIQUE,
    testamento TEXT,
    ordem INTEGER
);

CREATE TABLE IF NOT EXISTS capitulos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    livro_id INTEGER NOT NULL,
    numero INTEGER NOT NULL,

    UNIQUE(livro_id, numero),

    FOREIGN KEY (livro_id)
    REFERENCES livros(id)
);

CREATE TABLE IF NOT EXISTS versiculos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    capitulo_id INTEGER NOT NULL,
    numero INTEGER NOT NULL,
    texto TEXT NOT NULL,

    UNIQUE(capitulo_id, numero),

    FOREIGN KEY (capitulo_id)
    REFERENCES capitulos(id)
);

CREATE INDEX IF NOT EXISTS idx_livros_sigla
ON livros(sigla);

CREATE INDEX IF NOT EXISTS idx_capitulos_livro
ON capitulos(livro_id);

CREATE INDEX IF NOT EXISTS idx_versiculos_capitulo
ON versiculos(capitulo_id);
