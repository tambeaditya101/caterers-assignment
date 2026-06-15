import express from 'express';
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, 'data', 'caterers.json');

function getCaterers() {
  const raw = readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function saveCaterers(caterers) {
  writeFileSync(dataPath, JSON.stringify(caterers, null, 2));
}

app.get('/api/caterers', async (req, res) => {
  try {
    const caterers = await getCaterers();
    res.json({ caterers });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch caterers' });
  }
});

app.get('/api/caterers/:id', async (req, res) => {
  try {
    const caterers = await getCaterers();
    const id = parseInt(req.params.id);
    const caterer = caterers.find((c) => c.id === id);

    if (!caterer) {
      return res.status(404).json({ error: 'Caterer not found' });
    }

    res.json({ caterer });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch caterer' });
  }
});

app.post('/api/caterers', (req, res) => {
  try {
    const { name, location, pricePerPlate, cuisines, rating } = req.body;

    if (!name || !location || !pricePerPlate || !cuisines) {
      return res.status(400).json({
        error:
          'Missing required fields: name, location, pricePerPlate, cuisines',
      });
    }

    if (!Array.isArray(cuisines)) {
      return res.status(400).json({ error: 'cuisines must be an array' });
    }

    if (typeof pricePerPlate !== 'number' || pricePerPlate <= 0) {
      return res
        .status(400)
        .json({ error: 'pricePerPlate must be a positive number' });
    }

    if (
      rating !== undefined &&
      (typeof rating !== 'number' || rating < 0 || rating > 5)
    ) {
      return res
        .status(400)
        .json({ error: 'rating must be a number between 0 and 5' });
    }

    const caterers = getCaterers();

    const newId =
      caterers.length > 0 ? Math.max(...caterers.map((c) => c.id)) + 1 : 1;

    const newCaterer = {
      id: newId,
      name,
      location,
      pricePerPlate,
      cuisines,
      rating: rating || 0,
    };

    caterers.push(newCaterer);
    saveCaterers(caterers);

    res.status(201).json({ newCaterer });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create caterer' });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
