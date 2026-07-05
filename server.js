const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const UPLOAD_DIR = path.join(__dirname, 'uploads');
const DATA_FILE = path.join(__dirname, 'data.json');

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    categories: [{ id: 'default', name: 'Uncategorized' }],
    videos: []
  }, null, 2));
}

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeName = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, safeName);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('video/')) return cb(new Error('Only video files are allowed'));
    cb(null, true);
  }
});

app.use(express.json());
app.use('/uploads', express.static(UPLOAD_DIR));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/categories', (req, res) => {
  res.json(readData().categories);
});

app.post('/api/categories', (req, res) => {
  const name = (req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'Category name is required' });
  const data = readData();
  const category = { id: 'cat-' + Date.now(), name };
  data.categories.push(category);
  writeData(data);
  res.json(category);
});

app.get('/api/videos', (req, res) => {
  res.json(readData().videos);
});

app.post('/api/videos', upload.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No video file uploaded' });
  const categoryId = req.body.categoryId || 'default';
  const data = readData();
  const video = {
    id: 'vid-' + Date.now() + '-' + Math.round(Math.random() * 1e9),
    originalName: req.file.originalname,
    storedName: req.file.filename,
    size: req.file.size,
    categoryId,
    uploadedAt: new Date().toISOString()
  };
  data.videos.push(video);
  writeData(data);
  res.json(video);
});

app.delete('/api/videos/:id', (req, res) => {
  const data = readData();
  const video = data.videos.find(v => v.id === req.params.id);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  const filePath = path.join(UPLOAD_DIR, video.storedName);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  data.videos = data.videos.filter(v => v.id !== req.params.id);
  writeData(data);
  res.json({ success: true });
});

app.get('/download/:id', (req, res) => {
  const data = readData();
  const video = data.videos.find(v => v.id === req.params.id);
  if (!video) return res.status(404).send('Video not found');
  const filePath = path.join(UPLOAD_DIR, video.storedName);
  res.download(filePath, video.originalName);
});

app.listen(PORT, () => {
  console.log('Video Vault running on port ' + PORT);
});
