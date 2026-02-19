const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const dataPath = path.join(__dirname, 'data', 'bookmarks.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function ensureDataFile() {
  const dir = path.dirname(dataPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify({ bookmarks: [] }, null, 2));
  }
}

function readBookmarks() {
  ensureDataFile();
  const raw = fs.readFileSync(dataPath, 'utf8');
  const parsed = JSON.parse(raw);
  return parsed.bookmarks || [];
}

function writeBookmarks(bookmarks) {
  fs.writeFileSync(dataPath, JSON.stringify({ bookmarks }, null, 2));
}

function isValidUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (error) {
    return false;
  }
}

app.post('/api/bookmarks', (req, res) => {
  const { title, url } = req.body;

  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL are required.' });
  }

  if (!isValidUrl(url)) {
    return res.status(400).json({ error: 'URL must be a valid http/https URL.' });
  }

  const bookmarks = readBookmarks();
  const newBookmark = {
    id: bookmarks.length > 0 ? Math.max(...bookmarks.map((b) => b.id)) + 1 : 1,
    title: title.trim(),
    url: url.trim(),
  };

  bookmarks.unshift(newBookmark);
  writeBookmarks(bookmarks);
  return res.status(201).json(newBookmark);
});

app.get('/api/bookmarks', (_req, res) => {
  const bookmarks = readBookmarks();
  return res.json(bookmarks);
});

app.put('/api/bookmarks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, url } = req.body;

  if (!title || !url) {
    return res.status(400).json({ error: 'Title and URL are required.' });
  }

  if (!isValidUrl(url)) {
    return res.status(400).json({ error: 'URL must be a valid http/https URL.' });
  }

  const bookmarks = readBookmarks();
  const index = bookmarks.findIndex((bookmark) => bookmark.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Bookmark not found.' });
  }

  bookmarks[index] = { id, title: title.trim(), url: url.trim() };
  writeBookmarks(bookmarks);

  return res.json(bookmarks[index]);
});

app.delete('/api/bookmarks/:id', (req, res) => {
  const id = Number(req.params.id);
  const bookmarks = readBookmarks();
  const filtered = bookmarks.filter((bookmark) => bookmark.id !== id);

  if (filtered.length === bookmarks.length) {
    return res.status(404).json({ error: 'Bookmark not found.' });
  }

  writeBookmarks(filtered);
  return res.status(204).send();
});

app.listen(PORT, () => {
  ensureDataFile();
  console.log(`Server running at http://localhost:${PORT}`);
});
