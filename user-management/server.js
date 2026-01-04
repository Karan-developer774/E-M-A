const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = [
    { id: 1, name: 'Rahul', email: 'rahul@example.com' },
    { id: 2, name: 'Anya', email: 'anya@example.com' }
];

// GET all users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// GET single user
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if(user) res.json(user);
    else res.status(404).json({ message: 'User not found' });
});

// POST new user
app.post('/api/users', (req, res) => {
    const newUser = { id: Date.now(), ...req.body };
    users.push(newUser);
    res.json(newUser);
});

// PUT update user
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if(user) {
        user.name = req.body.name;
        user.email = req.body.email;
        res.json(user);
    } else res.status(404).json({ message: 'User not found' });
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json({ message: 'User deleted' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5173'));
