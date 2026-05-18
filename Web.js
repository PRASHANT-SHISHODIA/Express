import express from 'express';
import login from './Pages/login.js';
import submit from './Pages/sumbit.js';
const app = express();

app.get('/', (req, res) => {
  res.send(`Welcome to the Web Page!
    <a href="/login">Go to Login</a>`);
});

app.get('/login',(req, res) => {
  res.send(login());
});

app.post('/submit', (req, res) => {
  res.send(submit());
});

app.listen(3002, () => {
  console.log('Web server is running on port 3002');
});