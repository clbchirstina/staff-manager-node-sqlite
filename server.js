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
  const user = db.prepare('SELECT * FROM users WHERE username=?').get(req.body.username);
  if (user && bcrypt.compareSync(req.body.password, user.password)) {
    req.session.user = user.username;
    res.redirect('/index.html');
  } else {
    res.send('Login failed');
  }
});

// 認証チェック
function auth(req, res, next) {
  if (!req.session.user) return res.redirect('/login.html');
  next();
}

// CRUD
app.get('/api/staff', auth, (req, res) => {
  res.json(db.prepare('SELECT * FROM staff').all());
});

app.post('/api/staff', auth, (req, res) => {
  db.prepare('INSERT INTO staff (name, role, email) VALUES (?,?,?)')
    .run(req.body.name, req.body.role, req.body.email);
  res.sendStatus(200);
});

app.put('/api/staff/:id', auth, (req, res) => {
  db.prepare('UPDATE staff SET name=?, role=?, email=? WHERE id=?')
    .run(req.body.name, req.body.role, req.body.email, req.params.id);
  res.sendStatus(200);
});

app.delete('/api/staff/:id', auth, (req, res) => {
  db.prepare('DELETE FROM staff WHERE id=?').run(req.params.id);
  res.sendStatus(200);
});

app.listen(3000, () => console.log('http://localhost:3000'));
