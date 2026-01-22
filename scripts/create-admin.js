const bcrypt = require('bcrypt');
const Database = require('better-sqlite3');
const db = new Database('data.db');

const username = 'admin';
const password = bcrypt.hashSync('admin123', 10);

db.prepare('INSERT OR IGNORE INTO users (username, password) VALUES (?,?)')
  .run(username, password);

console.log('admin created');
