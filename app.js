const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'text/javascript; charset=UTF-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
    // Normalize URL and remove query string
    let reqUrl = req.url.split('?')[0];
    
    // Default route
    if (reqUrl === '/') {
        reqUrl = '/index.html';
    } else if (reqUrl === '/about') {
        reqUrl = '/about.html';
    }

    // Resolve safe file path inside public directory
    const safePath = path.normalize(reqUrl).replace(/^(\.\.[\/\\])+/, '');
    let filePath = path.join(__dirname, 'public', safePath);

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Try appending .html if extension is missing
                if (!extname) {
                    const htmlPath = filePath + '.html';
                    fs.readFile(htmlPath, (htmlErr, htmlContent) => {
                        if (htmlErr) {
                            res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
                            res.end('<h1>404 Not Found</h1>', 'utf-8');
                        } else {
                            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                            res.end(htmlContent, 'utf-8');
                        }
                    });
                    return;
                }
                res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.end('<h1>404 Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.end(`Server Error: ${err.code}`, 'utf-8');
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-cache'
            });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});