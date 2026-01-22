async function load() {
  const res = await fetch('/api/staff');
  const data = await res.json();
  const ul = document.getElementById('list');
  ul.innerHTML = '';
  data.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s.name + ' / ' + s.role + ' / ' + s.email;
    ul.appendChild(li);
  });
}
load();
