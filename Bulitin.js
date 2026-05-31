import express from 'express';
import path from 'path';
import morgan from 'morgan';
import { error } from 'console';
const app = express();

app.use(express.urlencoded({ extended: true }));
//Urlencoded ek inbulet labry hian jo hum  file main data ko dekne ke ke liya krte hian for the  show contant 
app.use(express.static('Local'));
// yeh bhi ek in lyabri hian jo css file ko read krne ke liya use hoti hain 
app.use(morgan('dev'));
//morgen ek extrnal lybriy hian jo humne inport ki hina yeh sab ka log dikhati hian 

app.get('/', (req, res) => {
  const  filePath = path.resolve('./View/Index.html');
  res.sendFile(filePath);
});



app.get('/login',(req, res) => {
  res.send(`<form action="/submit" method="post">
    <input type="text" name="username" placeholder="Username" required>
    <input type="password" name="password" placeholder="Password" required>
    <button >Login</button>
  </form>`);
});

app.post('/submit', (req, res) => {
  console.log(req.body);
  res.send('Form submitted successfully!');
}); 

app.use((error,req , res, next) =>{
  res.send("Somting went wrong")
      })
      //yeha humne coustem error bnaya hian isko jo humko kisi page par error hain toh isko show kra de 

app.listen(2000, () => {
  console.log('Web server is running on port 2000');
});