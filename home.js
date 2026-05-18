// const express = require('express');
import express from 'express';
import { about } from './about.js';
import { contact } from './Pages/contact.js';

const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to the Home Page!');
});

app.get('/about', about);

app.get('/contact', (req, res) => {
  res.send( contact() );
}); 

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});