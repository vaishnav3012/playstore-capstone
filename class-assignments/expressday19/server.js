const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Welcome to Express Server");
});

app.get("/status", (req, res) => {
  res.json({ server: "running", uptime: "OK" });
});

app.get("/products", (req, res) => {
  const name = req.query.name;

  if (name) {
    res.send(`Searching for product: ${name}`);
  } else {
    res.send("Please provide a product name");
  }
});

  app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "Orwell" },
  { id: 2, title: "The Alchemist", author: "Coelho" }
];


app.get("/books", (req, res) => {
  res.json(books);
});


app.post("/books", (req, res) => {
  books.push(req.body);
  res.send("Book added");
});


app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  Object.assign(book, req.body);
  res.send("Book updated");
});

 
app.delete("/books/:id", (req, res) => {
  books = books.filter(b => b.id !== parseInt(req.params.id));
  res.send("Book deleted");
});

  

app.listen(4000, () => {
  console.log("Server running on port 4000");
});

app.use((req, res) => {
  res.status(404).send("Route not found");
});