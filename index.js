const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

//tengah
app.use(cors());
app.use(express.json());

//sementara
let todos= [
    {id: 1, text: "belajar Express.js", completed:false},
    {id: 2, text: "Membuat REST API", completed:false},
    {id: 3, text: "Testing dengan POSTMAN", completed:true},
];

//GET
app.get("/api/todos", (req, res) => {
  res.json({
    success: true,
    message: "Data to-do berhasil diambil",
    data: todos
  });
});

// POST
app.post("/api/todos", (req, res) => {
  const { text } = req.body;

  const newTodo = {
    id: todos.length + 1,
    text: text,
    completed: false
  };

  todos.push(newTodo);

  res.json({
    success: true,
    message: "To-do berhasil ditambahkan",
    data: newTodo
  });
});

//server berjalan
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});


