import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "View"));
app.set("view engine", "ejs");
app.get("/", (req, res) => {
  res.render("Home", { name: "John Doe" });
});

app.get("/addUser", (req, res) => {
  res.render("adduser");
});

app.post("/Submit", (req, res) => {
  console.log(req.body);
  res.render("FormSubmitted", {
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  });
});

app.get('/user',(req,res)=>{
  const user = ["Alice", "Bob", "Charlie", 'David'];
  res.render("User", { user: user,isLoggedIn: false });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});