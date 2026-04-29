const express = require('express');
const app = express();

app.use(express.json());

let tasks = [];
let idCounter = 1;

app.get('/', (req, res) => {
  res.send('Task service running');
});

app.post('/tasks', (req, res) => {
  const task = {
    id: idCounter++,
    title: req.body.title,
    done: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) return res.status(404).send('Not found');

  task.done = true;
  res.json(task);
});

app.listen(3001, '0.0.0.0', () => {
  console.log('Task service running on 3001');
});