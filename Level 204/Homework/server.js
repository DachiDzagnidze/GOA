const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const products = [
    { id: 1, name: 'Apple', category: 'fruit' },
    { id: 2, name: 'Banana', category: 'fruit' },
    { id: 3, name: 'Carrot', category: 'vegetable' },
    { id: 4, name: 'Potato', category: 'vegetable' },
    { id: 5, name: 'Milk', category: 'dairy' },
    { id: 6, name: 'Cheese', category: 'dairy' }
];

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (parsedUrl.pathname === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading index.html');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else if (parsedUrl.pathname === '/api/products') {
        let filteredProducts = products;
        
        const nameQuery = parsedUrl.query.name;
        const categoryQuery = parsedUrl.query.category;

        if (nameQuery) {
            filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(nameQuery.toLowerCase()));
        }
        
        if (categoryQuery && categoryQuery !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === categoryQuery);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(filteredProducts));
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
