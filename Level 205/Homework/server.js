const http = require('http');
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

const readDB = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
};

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;
    
    if (req.method === 'GET' && pathname === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error loading frontend');
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
        return;
    }

    if (req.method === 'GET' && pathname === '/todos') {
        const todos = readDB();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(todos));
    }

    const getTodoMatch = pathname.match(/^\/todos\/([a-zA-Z0-9_-]+)$/);
    
    if (req.method === 'GET' && getTodoMatch) {
        const id = getTodoMatch[1];
        const todos = readDB();
        const todo = todos.find(t => String(t.id) === id);
        
        if (todo) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify(todo));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Todo not found' }));
        }
    }

    if (req.method === 'POST' && pathname === '/todos') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const newTodo = JSON.parse(body);
                const todos = readDB();
                
                newTodo.id = newTodo.id || Date.now();
                newTodo.completed = newTodo.completed || false;
                
                todos.push(newTodo);
                writeDB(todos);
                
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(newTodo));
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON data' }));
            }
        });
        return;
    }

    if (req.method === 'DELETE' && getTodoMatch) {
        const id = getTodoMatch[1];
        let todos = readDB();
        const initialLength = todos.length;
        
        todos = todos.filter(t => String(t.id) !== id);
        
        if (todos.length < initialLength) {
            writeDB(todos);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ message: 'Todo deleted successfully' }));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: 'Todo not found' }));
        }
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(3000, () => {
    console.log('Todo API is running on http://localhost:3000');
});
