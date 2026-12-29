const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve your ManthanVerse frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Create/connect to the local SQLite SQL database file
const db = new sqlite3.Database('./manthanverse.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to local SQL database: manthanverse.db');
    }
});

// Create SQL tables automatically if they do not exist yet
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS ideas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_email TEXT,
        title TEXT NOT NULL,
        problem TEXT,
        solution TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

// API Route to register a new user into the SQL database
app.post('/api/register', (req, res) => {
    const { full_name, email, password } = req.body;
    const sql = 'INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)';
    db.run(sql, [full_name, email, password], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'User saved to SQL database!', userId: this.lastID });
    });
});

// API Route to save a generated idea into the SQL database
app.post('/api/ideas', (req, res) => {
    const { user_email, title, problem, solution } = req.body;
    const sql = 'INSERT INTO ideas (user_email, title, problem, solution) VALUES (?, ?, ?, ?)';
    db.run(sql, [user_email, title, problem, solution], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Idea saved to SQL database!', ideaId: this.lastID });
    });
});

// API Route to fetch all saved ideas from the SQL database
app.get('/api/ideas', (req, res) => {
    db.all('SELECT * FROM ideas ORDER BY created_at DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Start the backend server (uses Render's cloud port or 3000 locally)
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`ManthanVerse server running on port ${PORT}`);
});

