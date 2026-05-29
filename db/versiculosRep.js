const db = require('./database');

const VersiculosRepository = {
  /**
   * Insere um versículo no banco. Caso já exista (UNIQUE capitulo_id + numero), ignora.
   * @param {number} capituloId - ID do capítulo
   * @param {number} numero - Número do versículo
   * @param {string} texto - Texto do versículo
   * @returns {Promise<number>} ID do registro inserido ou 0 se ignorado
   */
  create(capituloId, numero, texto) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT OR IGNORE INTO versiculos (capitulo_id, numero, texto)
        VALUES (?, ?, ?)
      `;
      db.run(query, [capituloId, numero, texto], function (err) {
        if (err) {
          console.error('[Repository] Erro ao inserir versículo:', err.message);
          return reject(err);
        }
        resolve(this.lastID);
      });
    });
  },

  /**
   * Obtém todos os versículos de um capítulo específico ordenados por número
   * @param {number} capituloId - ID do capítulo
   * @returns {Promise<Array<Object>>}
   */
  getByCapituloId(capituloId) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM versiculos WHERE capitulo_id = ? ORDER BY numero ASC`;
      db.all(query, [capituloId], (err, rows) => {
        if (err) {
          console.error('[Repository] Erro ao listar versículos por capítulo:', err.message);
          return reject(err);
        }
        resolve(rows);
      });
    });
  },

  /**
   * Busca um versículo específico por sigla do livro, número do capítulo e número do versículo
   * @param {string} sigla - Sigla do livro (ex: 'gn')
   * @param {number} capitulo - Número do capítulo
   * @param {number} versiculo - Número do versículo
   * @returns {Promise<Object|null>}
   */
  getByReference(sigla, capitulo, versiculo) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          v.numero AS versiculo_numero,
          v.texto AS versiculo_texto,
          c.numero AS capitulo_numero,
          l.nome AS livro_nome,
          l.sigla AS livro_sigla,
          l.testamento AS livro_testamento
        FROM versiculos v
        JOIN capitulos c ON v.capitulo_id = c.id
        JOIN livros l ON c.livro_id = l.id
        WHERE LOWER(l.sigla) = LOWER(?)
          AND c.numero = ?
          AND v.numero = ?
      `;
      db.get(query, [sigla, capitulo, versiculo], (err, row) => {
        if (err) {
          console.error('[Repository] Erro ao buscar versículo por referência:', err.message);
          return reject(err);
        }
        resolve(row || null);
      });
    });
  },

  /**
   * Retorna um versículo aleatório de toda a Bíblia
   * @returns {Promise<Object|null>}
   */
  getRandom() {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          v.numero AS versiculo_numero,
          v.texto AS versiculo_texto,
          c.numero AS capitulo_numero,
          l.nome AS livro_nome,
          l.sigla AS livro_sigla,
          l.testamento AS livro_testamento
        FROM versiculos v
        JOIN capitulos c ON v.capitulo_id = c.id
        JOIN livros l ON c.livro_id = l.id
        ORDER BY RANDOM()
        LIMIT 1
      `;
      db.get(query, [], (err, row) => {
        if (err) {
          console.error('[Repository] Erro ao buscar versículo aleatório:', err.message);
          return reject(err);
        }
        resolve(row || null);
      });
    });
  },

  /**
   * Realiza busca textual em todos os versículos da Bíblia
   * @param {string} termo - Termo de busca (ex: 'amor')
   * @returns {Promise<Array<Object>>}
   */
  search(termo) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT 
          v.numero AS versiculo_numero,
          v.texto AS versiculo_texto,
          c.numero AS capitulo_numero,
          l.nome AS livro_nome,
          l.sigla AS livro_sigla
        FROM versiculos v
        JOIN capitulos c ON v.capitulo_id = c.id
        JOIN livros l ON c.livro_id = l.id
        WHERE v.texto LIKE ?
        ORDER BY l.ordem ASC, c.numero ASC, v.numero ASC
        LIMIT 100
      `;
      db.all(sql, [`%${termo}%`], (err, rows) => {
        if (err) {
          console.error('[Repository] Erro ao buscar versículos por termo:', err.message);
          return reject(err);
        }
        resolve(rows);
      });
    });
  },

  /**
   * Obtém estatísticas gerais do banco
   * @returns {Promise<Object>}
   */
  getStats() {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          (SELECT COUNT(*) FROM livros) AS total_livros,
          (SELECT COUNT(*) FROM capitulos) AS total_capitulos,
          (SELECT COUNT(*) FROM versiculos) AS total_versiculos
      `;
      db.get(query, [], (err, row) => {
        if (err) {
          console.error('[Repository] Erro ao obter estatísticas:', err.message);
          return reject(err);
        }
        resolve(row);
      });
    });
  }
};

module.exports = VersiculosRepository;
