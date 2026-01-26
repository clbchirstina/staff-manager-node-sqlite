console.log('login.js loaded');

async function login() {
  try {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // 👇 ここを必ず「手入力」
    const url = 'http://localhost:3000/login';

    console.log('POST to', url);

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      location.href = '/index.html';
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (e) {
    console.error('LOGIN ERROR:');
    alert('通信エラー');
  }
}
