const fs = require('fs');
const path = require('path');
const db = require('./database');

/**
 * Executa as migrações do banco de dados lendo o arquivo schema.sql
 * @returns {Promise<void>}
 */
function runMigrations() {
  return new Promise((resolve, reject) => {
    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    // Executa cada statement SQL separadamente
    db.exec(schema, (err) => {
      if (err) {
        console.error('[Migrations] Erro ao executar migrações:', err.message);
        return reject(err);
      }
      console.log('[Migrations] Schema do banco aplicado com sucesso.');
      resolve();
    });
  });
}

module.exports = { runMigrations };
