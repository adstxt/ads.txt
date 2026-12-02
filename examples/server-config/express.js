// Node.js / Express: serve ads.txt and app-ads.txt as plain text.
// Register these routes BEFORE any SPA catch-all route (app.get('*', ...)).

const express = require('express');
const path = require('path');

const app = express();

for (const file of ['ads.txt', 'app-ads.txt']) {
  app.get(`/${file}`, (req, res) => {
    res.type('text/plain; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=3600');
    res.sendFile(path.join(__dirname, 'public', file), (err) => {
      if (err) res.status(404).type('text/plain').send('Not found');
    });
  });
}

// ...your other routes and SPA fallback go after this

app.listen(3000, () => console.log('Listening on http://localhost:3000'));
