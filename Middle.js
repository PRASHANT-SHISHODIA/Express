import expreess from 'express';
const app = expreess();

// app.use((req, res, next) => {
//   console.log('This is a middleware function'+req.url); 
//   next();
// });

app.use((req, res, next) => {
  if(!req.query.age || req.query.age < 18){
    res.send('You are not allowed to access this page');
  } else{
    next();
  }
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.get('/contact', (req, res) => {
  res.send('Contact us at contact@example.com');  
});

app.listen(3060, () => {
  console.log('Web server is running on port 3060 ');
});