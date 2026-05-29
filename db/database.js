const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(process.cwd(), 'db/biblia.sqlite');

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('[Database] Erro ao conectar ao SQLite:', err.message);
  } else {
    console.log('[Database] Conectado ao SQLite em:', DB_PATH);
  }
});

db.run('PRAGMA journal_mode=WAL');

module.exports = db;
