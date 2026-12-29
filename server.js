const express = require('express');
const initSqlJs = require('sql.js');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve your ManthanVerse frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

let db;
const DB_FILE = './manthanverse.db';

// Helper to save SQL database changes to disk
function saveDatabase() {
    const data = db.export();
    fs.writeFileSync(DB_FILE, Buffer.from(data));
}

// Initialize SQLite SQL database
initSqlJs().then((SQL) => {
    if (fs.existsSync(DB_FILE)) {
        const fileBuffer = fs.readFileSync(DB_FILE);
        db = new SQL.Database(fileBuffer);
    } else {
        db = new SQL.Database();
    }

    // Create SQL tables automatically if they do not exist yet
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

    saveDatabase();
    console.log('Connected to SQLite SQL database: manthanverse.db');

    // Start the backend server once database is ready
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`ManthanVerse server running on port ${PORT}`);
    });
});

// API Route 1: Register a new user into the SQL database
app.post('/api/register', (req, res) => {
    try {
        const { full_name, email, password } = req.body;
        db.run('INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)', [full_name, email, password]);
        saveDatabase();
        res.json({ message: 'User saved to SQL database!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API Route 2: Save a generated idea into the SQL database
app.post('/api/ideas', (req, res) => {
    try {
        const { user_email, title, problem, solution } = req.body;
        db.run('INSERT INTO ideas (user_email, title, problem, solution) VALUES (?, ?, ?, ?)', [user_email, title, problem, solution]);
        saveDatabase();
        res.json({ message: 'Idea saved to SQL database!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API Route 3: Fetch all saved ideas from the SQL database
app.get('/api/ideas', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM ideas ORDER BY created_at DESC');
        const rows = [];
        while (stmt.step()) {
            rows.push(stmt.getAsObject());
        }
        stmt.free();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
