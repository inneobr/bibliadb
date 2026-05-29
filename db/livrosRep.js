const db = require('./database');

const LivrosRepository = {
  /**
   * Insere um livro no banco. Caso já exista (UNIQUE sigla), ignora.
   * @param {Object} livro - Livro contendo nome, sigla, testamento, ordem
   * @returns {Promise<number>} ID do registro inserido ou 0 se ignorado
   */
  create(livro) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT OR IGNORE INTO livros (nome, sigla, testamento, ordem)
        VALUES (?, ?, ?, ?)
      `;
      db.run(
        query,
        [livro.nome, livro.sigla, livro.testamento, livro.ordem],
        function (err) {
          if (err) {
            console.error('[Repository] Erro ao inserir livro:', err.message);
            return reject(err);
          }
          resolve(this.lastID);
        }
      );
    });
  },

  /**
   * Obtém um livro por sua sigla
   * @param {string} sigla - Sigla do livro (ex: 'gn')
   * @returns {Promise<Object|null>}
   */
  getBySigla(sigla) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM livros WHERE sigla = ?`;
      db.get(query, [sigla.toLowerCase()], (err, row) => {
        if (err) {
          console.error('[Repository] Erro ao obter livro por sigla:', err.message);
          return reject(err);
        }
        resolve(row || null);
      });
    });
  },

  /**
   * Lista todos os livros ordenados por ordem
   * @returns {Promise<Array<Object>>}
   */
  getAll() {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM livros ORDER BY ordem ASC`;
      db.all(query, [], (err, rows) => {
        if (err) {
          console.error('[Repository] Erro ao listar todos os livros:', err.message);
          return reject(err);
        }
        resolve(rows);
      });
    });
  }
};

module.exports = LivrosRepository;
