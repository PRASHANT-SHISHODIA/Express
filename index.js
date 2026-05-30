import express from 'express';
import Path from 'path';

const absolutepath = Path.resolve('File');

// app.use(express.static(publicpath)); 


// yha par hume ek root directory ki jarurat hai jisme hum apne sare html file ko store karenge aur usko humne resolve kar diya hai jisse ki hum usko easily access kr ske
// import { fileURLToPath } from 'url'
const app = express();

const publicpath = Path.resolve('public');
console.log( "this is the public path:",publicpath)
app.use(express.static(publicpath));

app.get('/', (req, res) => {
  // const absolutepath = Path.resolve('File/home.html'); // yeh toh file import karne ke liye hai hain jo ki file ke andar hai aur usko humne resolve kar diya hai but hum isko second thra se bhi kr sakte hain  jase abhi hum krege 
  res.sendFile(absolutepath+'/home.html');
});

app.get('/login', (req, res) => {
  // const absolutepath = Path.resolve('File/login.html');
  res.sendFile(absolutepath + '/login.html');
});

app.get('/about', (req, res) => {
  // const absolutepath = Path.resolve('File/about.html');
  res.sendFile(absolutepath + '/about.html');
});

app.use((req, res) => {
  // const absolutepath = Path.resolve('File/404.html');
  res.status(404).sendFile(absolutepath + '/404.html');
});

app.listen(3050, () => {
  console.log('Web server is running on port 3050');
});