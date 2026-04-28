const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;
const users = [];

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

//  Register a new user
app.post('/user', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    // Check if user is already registered
    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
        return res.status(409).json({ message: 'User already registered' });
    }
    const user = { id: users.length + 1, username, password };
    users.push(user);
    res.status(201).json({ message: 'User registered successfully', user });
});

// Get Registered Users
app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); 