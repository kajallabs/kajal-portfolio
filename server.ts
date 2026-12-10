import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Ensure data and uploads directories exist
const dataDir = path.resolve(__dirname, 'data');
const uploadsDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const messagesFile = path.resolve(dataDir, 'messages.json');
const settingsFile = path.resolve(dataDir, 'settings.json');
const resumePath = path.resolve(uploadsDir, 'resume.pdf');

// Helper to load/save JSON
function readJSON(file: string, fallback: any) {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf-8'));
    }
  } catch {
    // fallback
  }
  return fallback;
}

function writeJSON(file: string, data: any) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing JSON:', err);
  }
}

// Initial settings fallback
const defaultSettings = {
  email: 'kajal25cs@student.mes.ac.in',
  linkedin: 'https://www.linkedin.com/in/kajal-vishwakarma-b6b640396',
  github: 'https://github.com/kajallabs',
  instagram: 'https://www.instagram.com/kajal.*.ll?mdxt=MXV6aXljeG43Y2xqeQ==',
  facebook: 'https://www.facebook.com/profile.php?id=61595773452856&mibextid=ZbWKwL',
};

// ========================
// API Endpoints
// ========================

app.get('/api', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'portfolio-api', version: '2.0.0' });
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST /api/contact - Validated contact message submission
app.post('/api/contact', (req: Request, res: Response): any => {
  const { name, email, message } = req.body || {};

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    return res.status(422).json({ detail: 'Name must be between 2 and 100 characters.' });
  }

  if (!EMAIL_RE.test(trimmedEmail)) {
    return res.status(422).json({ detail: 'Please enter a valid email address.' });
  }

  if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
    return res.status(422).json({ detail: 'Message must be between 10 and 3000 characters.' });
  }

  const messages = readJSON(messagesFile, []);
  const newMessage = {
    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    name: trimmedName,
    email: trimmedEmail,
    message: trimmedMessage,
    receivedAt: new Date().toISOString(),
  };

  messages.push(newMessage);
  writeJSON(messagesFile, messages);

  return res.status(200).json({
    ok: true,
    id: newMessage.id,
    receivedAt: newMessage.receivedAt,
  });
});

// GET /api/contact - List contact messages
app.get('/api/contact', (_req: Request, res: Response) => {
  const messages = readJSON(messagesFile, []);
  res.json(messages.map((m: any) => ({ id: m.id, name: m.name, email: m.email, receivedAt: m.receivedAt })));
});

// GET /api/resume/status
app.get('/api/resume/status', (_req: Request, res: Response) => {
  const exists = fs.existsSync(resumePath);
  res.json({ configured: exists });
});

// GET /api/resume - Download / Stream resume PDF
app.get('/api/resume', (_req: Request, res: Response): any => {
  if (fs.existsSync(resumePath)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="Kajal-Vishwakarma-Resume.pdf"');
    return res.sendFile(resumePath);
  }

  // Fallback to public/resume.pdf if present
  const publicResume = path.resolve(__dirname, 'public', 'resume.pdf');
  if (fs.existsSync(publicResume)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="Kajal-Vishwakarma-Resume.pdf"');
    return res.sendFile(publicResume);
  }

  return res.status(404).json({ detail: 'Resume PDF not configured yet.' });
});

// GET /api/settings - Retrieve social & email settings
app.get('/api/settings', (_req: Request, res: Response) => {
  const settings = readJSON(settingsFile, defaultSettings);
  res.json(settings);
});

// PUT /api/settings - Update social & email settings
app.put('/api/settings', (req: Request, res: Response) => {
  const current = readJSON(settingsFile, defaultSettings);
  const updated = {
    ...current,
    ...req.body,
  };
  writeJSON(settingsFile, updated);
  res.json({ ok: true, settings: updated });
});

// ========================
// Vite Integration
// ========================

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
