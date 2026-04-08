const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'database.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper function to read database.json
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading database:', err);
        return [];
    }
};

// Helper function to write to database.json
const writeDB = (data) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error('Error writing to database:', err);
    }
};

// API Route: Save contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const submissions = readDB();
    const newSubmission = {
        id: Date.now(),
        name,
        email,
        message,
        timestamp: new Date().toISOString()
    };

    submissions.push(newSubmission);
    writeDB(submissions);

    res.status(201).json({ message: 'Submission saved successfully' });
});

// API Route: Get all submissions for Admin
app.get('/api/submissions', (req, res) => {
    const submissions = readDB();
    res.json(submissions);
});

// Route for dynamic services (example data)
app.get('/api/services', (req, res) => {
    const services = [
        { id: 1, title: 'Tutoring', description: 'One-on-one sessions for academic excellence.' },
        { id: 2, title: 'Career Guidance', description: 'Help with resumes, interviews, and job searches.' },
        { id: 3, title: 'Housing Assistance', description: 'Finding safe and affordable student housing.' },
        { id: 4, title: 'Event Planning', description: 'Organizing workshops, webinars, and social events.' }
    ];
    res.json(services);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
