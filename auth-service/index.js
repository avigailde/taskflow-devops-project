const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Auth Service is running');
});

app.post('/login', (req, res) => {
  res.json({ token: "fake-jwt-token" });
});

const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
  console.log(`Auth service running on port ${port}`);
});