# Staff Manager (Node.js + SQLite)

個人利用向けの簡易人員情報管理システムです。  
LAN / VPN 内での利用を想定しています。

## 機能
- 管理者ログイン
- 人員情報の追加・編集・削除
- CSV インポート / エクスポート（予定）
- SQLite 使用（軽量・無料）

## 動作環境
- macOS / Windows / Linux
- Node.js 18+

## 起動方法

```bash
npm install
node scripts/create-admin.js
node server.js

ブラウザで：
http://localhost:3000/login.html
初期管理者：
ID: admin
PW: admin123