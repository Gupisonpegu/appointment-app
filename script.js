document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  const output = document.getElementById('output');

  function load() {
    const data = JSON.parse(localStorage.getItem('appointments') || '[]');
    if(data.length === 0) {
      output.innerHTML = '<p>No registrations yet.</p>';
      return;
    }
    let html = '<ul class="list-group">';
    data.forEach((d, i) => {
      html += `<li class="list-group-item"><strong>${d.name}</strong> — ${d.email} — ${d.phone}</li>`;
    });
    html += '</ul>';
    output.innerHTML = html;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // simple validation
    if(!name || !email || !phone) {
      alert('Please fill all fields');
      return;
    }

    const arr = JSON.parse(localStorage.getItem('appointments') || '[]');
    arr.push({name, email, phone, createdAt: new Date().toISOString()});
    localStorage.setItem('appointments', JSON.stringify(arr));

    alert('Registration saved!');
    form.reset();
    load();
  });

  load();
});
