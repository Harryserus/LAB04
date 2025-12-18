import express from "express";
import { formatTitle } from "./utils/format";
import {
  loadTodos,
  saveTodos,
  addTodo
} from "./services/todoService";

const app = express();

app.use(express.urlencoded({ extended: true }));

/* =========================
   Problem 1 — Module + Route
   ========================= */
app.get("/hello", (req, res) => {
  const name = String(req.query.name ?? "student");
  res.send(`<h1>Hello ${formatTitle(name)}</h1>`);
});

/* =========================
   Problem 3 — Todo App
   ========================= */
app.get("/", (req, res) => {
  const todos = loadTodos();

  const items = todos
    .map(t => `<li>${t.done ? "✅" : "⬜"} ${t.title}</li>`)
    .join("");

  res.send(`
    <h1>Todo List</h1>
    <ul>${items}</ul>

    <form method="POST" action="/todos">
      <input name="title" placeholder="New todo" />
      <button type="submit">Add</button>
    </form>
  `);
});

app.post("/todos", (req, res) => {
  const title = String(req.body.title ?? "").trim();
  if (!title) {
    return res.status(400).send("Title is required");
  }

  const todos = loadTodos();
  const updated = addTodo(todos, title);
  saveTodos(updated);

  res.redirect("/");
});



app.listen(3000, () => {
  console.log("Problem 1: http://localhost:3000/hello?name=toey");
  console.log("Problem 3: http://localhost:3000");
});
