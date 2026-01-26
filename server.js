const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const Database = require('better-sqlite3');
const multer = require('multer');
const fs = require('fs');

const app = express();
const db = new Database('data.db');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false
}));

app.use(express.static('public'));

// DB初期化
db.prepare(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE,
  password TEXT
)`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS staff (
  id INTEGER PRIMARY KEY,
  name TEXT,
  role TEXT,
  email TEXT
)`).run();

// ログイン
app.post('/login', (req, res) => {
  console.log('LOGIN HIT');

  const { username, password } = req.body;

  const user = db
    .prepare('SELECT * FROM users WHERE username = ?')
    .get(username);

  if (!user) {
    return res.json({ success: false, message: 'User not found' });
  }

  if (!bcrypt.compareSync(password, user.password)) {
    return res.json({ success: false, message: 'Wrong password' });
  }

  req.session.user = user.username;
  res.json({ success: true });
});


// 認証チェック
function auth(req, res, next) {
  if (!req.session.user) return res.redirect('/login.html');
  next();
}

// CRUD
app.get('/api/staff', requireLogin, (req, res) => {
  res.json(db.prepare('SELECT * FROM staff').all());
});

app.post('/api/staff', requireLogin, (req, res) => {
  const { name, role, email } = req.body;
  console.log(req.body);   // ← これを一時的に入れる
  db.prepare(
    'INSERT INTO staff (name, role, email) VALUES (?, ?, ?)'
  ).run(name, role, email);
  res.json({ success: true });
});


app.put('/api/staff/:id', requireLogin, (req, res) => {
  const { name, role, email } = req.body;
  db.prepare(
    'UPDATE staff SET name=?, role=?, email=? WHERE id=?'
  ).run(name, role, email, req.params.id);
  res.json({ success: true });
});

app.delete('/api/staff/:id', requireLogin, (req, res) => {
  db.prepare('DELETE FROM staff WHERE id=?').run(req.params.id);
  res.json({ success: true });
});

app.listen(3000, () => console.log('http://localhost:3000'));

function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}
