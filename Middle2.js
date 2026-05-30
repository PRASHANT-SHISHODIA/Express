import express from 'express';

const app = express();

const checkage = (req, res, next) => {
  if(req.query.age && req.query.age < 18) {
    return res.send("You are not eligible to access this page.");
  }
  next();
};

app.get('', (req, res) => {
  res.send('Hello, World!');
});

app.get('/about', checkage, (req, res) => {
  res.send('This is the about page.');
});

app.get('/contact', checkage, (req, res) => {
  res.send('This is the contact page.');
});

app.get('/product', (req, res) => {
  
  res.send('This is the product page.'  );
});

app.listen(4022, () => {
  console.log('Web server is running on port 4022');
});