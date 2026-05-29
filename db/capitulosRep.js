const db = require('./database');

const CapitulosRepository = {
  /**
   * Insere um capítulo no banco. Caso já exista (UNIQUE livro_id + numero), ignora.
   * @param {number} livroId - ID do livro
   * @param {number} numero - Número do capítulo
   * @returns {Promise<number>} ID do registro inserido ou 0 se ignorado
   */
  create(livroId, numero) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT OR IGNORE INTO capitulos (livro_id, numero)
        VALUES (?, ?)
      `;
      db.run(query, [livroId, numero], function (err) {
        if (err) {
          console.error('[Repository] Erro ao inserir capítulo:', err.message);
          return reject(err);
        }
        resolve(this.lastID);
      });
    });
  },

  /**
   * Obtém todos os capítulos de um livro ordenados por número
   * @param {number} livroId - ID do livro
   * @returns {Promise<Array<Object>>}
   */
  getByLivroId(livroId) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM capitulos WHERE livro_id = ? ORDER BY numero ASC`;
      db.all(query, [livroId], (err, rows) => {
        if (err) {
          console.error('[Repository] Erro ao listar capítulos por livro:', err.message);
          return reject(err);
        }
        resolve(rows);
      });
    });
  },

  /**
   * Obtém um capítulo específico por livro_id e número
   * @param {number} livroId - ID do livro
   * @param {number} numero - Número do capítulo
   * @returns {Promise<Object|null>}
   */
  getByLivroAndNumero(livroId, numero) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM capitulos WHERE livro_id = ? AND numero = ?`;
      db.get(query, [livroId, numero], (err, row) => {
        if (err) {
          console.error('[Repository] Erro ao obter capítulo por livro e número:', err.message);
          return reject(err);
        }
        resolve(row || null);
      });
    });
  }
};

module.exports = CapitulosRepository;
