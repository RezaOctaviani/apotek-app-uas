const fetch = require('node-fetch');

async function testLogin() {
  const res = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: 'admin@apotek.com',
      password: 'admin123',
    }),
  });

  const data = await res.json();
  console.log('Status:', res.status);
  console.log('Response:', data);
}

testLogin().catch(console.error);