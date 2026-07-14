const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, '.')));

// If no matching static file is found, you can optionally fallback to index.html
// However, since it's a multi-page site, we'll let Express handle normal 404s.

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
