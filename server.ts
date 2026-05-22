import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// In-Memory databases to simulate self-hosted JWT users, postgres records, and Redis key-values
const inMemoryPostgres = {
  users: [
    { id: 1, username: 'admin', email: 'admin@datacraft.dev', role: 'admin', credits: 100, active: true },
    { id: 2, username: 'ahmad', email: 'ahmad@example.com', role: 'developer', credits: 50, active: true },
    { id: 3, username: 'guest', email: 'guest@example.com', role: 'visitor', credits: 5, active: false }
  ],
  projects: [
    { id: 101, name: 'SaaS Landing Page', sections_count: 4, db_provider: 'Supabase', last_modified: '2026-05-22' },
    { id: 102, name: 'Portfolio Studio', sections_count: 5, db_provider: 'Neon PostgreSQL', last_modified: '2026-05-21' }
  ],
  logs: [
    { timestamp: new Date().toISOString(), type: 'INFO', message: 'Database initialized successfully.' },
    { timestamp: new Date().toISOString(), type: 'AUTH', message: 'Admin generated token with secret [HS256_DEFAULT].' }
  ]
};

const inMemoryRedis: Record<string, string> = {
  'session:admin:token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  'cache:unsplash:developer': '[{"id":"1", "url": "https://images.unsplash.com/photo-1555066931-4365d14bab8c"}]',
  'rate_limit:127.0.0.1': '14'
};

// Helper to initialize GoogleGenAI safely in case of missing keys
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (err) {
    console.error('Failed to initialize Google GenAI SDK:', err);
  }
}

// Curated high-res Unsplash links for zero-key free images
const curatedImageCollection = {
  tech: [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80'
  ],
  business: [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
  ],
  design: [
    'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80'
  ],
  people: [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  ],
  nature: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80'
  ]
};

// Simulated Gemini Response in case of no key or fallback
function getOfflineAISampling(prompt: string): any[] {
  const normalized = prompt.toLowerCase();
  
  if (normalized.includes('hero')) {
    return [
      {
        id: `section-${Date.now()}-1`,
        type: 'hero',
        title: 'Empower Your Engineering Pipeline',
        subtitle: 'Fully-controlled, self-hosted, scalable developer frameworks',
        content: 'DataCraft is the ultimate platform where you control 100% of your keys, JWT schemas, and PostgreSQL connections. Run without platform taxes.',
        ctaText: 'Deploy to Cloud',
        ctaLink: '#db-sandbox',
        image: curatedImageCollection.tech[0],
        style: {
          bgClass: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-500/20',
          align: 'left'
        }
      }
    ];
  } else if (normalized.includes('services') || normalized.includes('features')) {
    return [
      {
        id: `section-${Date.now()}-2`,
        type: 'features',
        title: 'Core Engine Modules',
        subtitle: 'Production-ready database hooks and premium client side features',
        features: [
          { name: 'Self-Hosted JWT Authentication', description: 'Complete customization of headers, algorithm variables, and user claims.', icon: 'ShieldCheck' },
          { name: 'Postgres & Redis Gatekeepers', description: 'Run direct SQL scratchpads or cached keys sandbox.', icon: 'Database' },
          { name: 'Elementor Engine Export', description: 'Download production JSON schemas directly compatible with WordPress Elementor builder.', icon: 'Download' }
        ],
        style: {
          bgClass: 'bg-slate-900 text-slate-150 border-t border-slate-800',
          align: 'center'
        }
      }
    ];
  } else if (normalized.includes('faq')) {
    return [
      {
        id: `section-${Date.now()}-3`,
        type: 'faq',
        title: 'Frequently Answered Inquiries',
        subtitle: 'Unveiling self-hosted database schemas & asset questions',
        features: [
          { name: 'Are the databases fully free?', description: 'Yes, we provide built-in config panels for 100% free hosting suppliers including Supabase, Neon PostgreSQL, MongoDB Atlas, and SQLite.' },
          { name: 'How does the Elementor JSON export operate?', description: 'We map sections and columns into the standard Elementor section/widget array structure, exportable as an imported template.' }
        ],
        style: {
          bgClass: 'bg-slate-950 text-slate-100',
          align: 'center'
        }
      }
    ];
  } else if (normalized.includes('testimonials')) {
    return [
      {
        id: `section-${Date.now()}-4`,
        type: 'testimonials',
        title: 'What developers are stating',
        subtitle: 'Genuine feedback on self-hosted data solutions',
        features: [
          { name: 'John Doe, Dev Lead', description: 'DataCraft is an amazing tool. We gained 100% control over our JWT and Supabase integrations!' },
          { name: 'Sara S., Indie Maker', description: 'Exporting directly to WordPress Elementor JSON saved me hundreds of hours.' }
        ],
        style: {
          bgClass: 'bg-slate-900 text-slate-100',
          align: 'center'
        }
      }
    ];
  } else if (normalized.includes('contact')) {
    return [
      {
        id: `section-${Date.now()}-5`,
        type: 'contact',
        title: 'Initialize Your Self-Hosted Era',
        subtitle: 'Reach out to get complete setups',
        content: 'Configure your free PostgreSQL or Supabase token above and deploy instantly.',
        ctaText: 'Send Message',
        ctaLink: '#',
        style: {
          bgClass: 'bg-indigo-950/20 text-slate-100 border border-slate-800',
          align: 'center'
        }
      }
    ];
  }

  // General catch-all template
  return [
    {
      id: `section-${Date.now()}-1`,
      type: 'hero',
      title: 'Crafted with AI Website Intelligence',
      subtitle: 'Your custom specified page architecture is completed',
      content: `Prompt: "${prompt}". Your dynamic page section was generated with clean state styling, Unsplash integration, and complete layout properties.`,
      ctaText: 'Explore System',
      ctaLink: '#',
      image: curatedImageCollection.tech[1],
      style: {
        bgClass: 'bg-slate-900 text-slate-100 border border-indigo-500/10',
        align: 'left'
      }
    }
  ];
}

// REST Endpoints

// 1. GEMINI SECTION GENERATOR
app.post('/api/gemini/generate', async (req, res) => {
  const { prompt } = req.body;
  
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'A search or build prompt is required.' });
  }

  if (!ai) {
    // Graceful fallback to offline generation if Gemini API key not configured
    console.log('Using beautiful offline dynamic generation...');
    const sections = getOfflineAISampling(prompt);
    return res.json({ sections, isOffline: true });
  }

  try {
    const systemPrompt = `You are an AI Website Layout Architect.
Your task is to convert prompt requirements into a single styled website section object, to be rendered dynamically in our builder.
The section must precisely match the user's intent. Return ONLY a single structured item inside a JSON array.

Strict guidelines:
- Choose from Section Types: "hero", "features", "testimonials", "faq", "contact".
- Pick appropriate background class (Tailwind CSS, e.g. "bg-gradient-to-r from-slate-900 to-indigo-950 text-white", "bg-slate-900 text-slate-100", "bg-indigo-950/40 text-slate-150 border border-indigo-500/20").
- If type is 'features', 'testimonials', or 'faq', populate a "features" array containing at least 2 objects, each with a 'name', 'description', and a 'icon' (valid Lucide icons like Shield, Database, Layout, User, Settings, Info, Smartphone, Mail, Globe, Sparkles).
- You MUST provide clean, premium copy content without developer boilerplate tags.

Always output a JSON array of sections. No markdown tags other than the JSON itself.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Unique section ID" },
              type: { type: Type.STRING, description: 'Type: "hero" | "features" | "testimonials" | "faq" | "contact"' },
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              content: { type: Type.STRING, description: "General description payload" },
              ctaText: { type: Type.STRING },
              ctaLink: { type: Type.STRING },
              image: { type: Type.STRING, description: "Unsplash image URL context" },
              features: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    icon: { type: Type.STRING, description: "Lucide icon name" }
                  },
                  required: ["name", "description"]
                }
              },
              style: {
                type: Type.OBJECT,
                properties: {
                  bgClass: { type: Type.STRING, description: "Tailwind background class" },
                  align: { type: Type.STRING, description: "Alignment: 'left' | 'center' | 'right'" }
                }
              }
            },
            required: ["id", "type", "title", "style"]
          }
        }
      }
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error('Empty response from model');
    }

    const sections = JSON.parse(outputText.trim());
    res.json({ sections, isOffline: false });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    // Gracefully recover with beautiful local generator
    const sections = getOfflineAISampling(prompt);
    res.json({ sections, isOffline: true, error: error.message });
  }
});

// 2. STABILITY FREE IMAGES BROKER (Mocking Search with Curated Assets)
app.get('/api/assets/images', (req, res) => {
  const query = (req.query.q || 'tech').toString().toLowerCase();

  let results: string[] = [];
  if (query.includes('tech') || query.includes('code') || query.includes('software')) {
    results = curatedImageCollection.tech;
  } else if (query.includes('biz') || query.includes('business') || query.includes('finance') || query.includes('office')) {
    results = curatedImageCollection.business;
  } else if (query.includes('ui') || query.includes('design') || query.includes('art') || query.includes('creative')) {
    results = curatedImageCollection.design;
  } else if (query.includes('people') || query.includes('user') || query.includes('team') || query.includes('customer')) {
    results = curatedImageCollection.people;
  } else if (query.includes('nature') || query.includes('forest') || query.includes('sky')) {
    results = curatedImageCollection.nature;
  } else {
    // Mix them
    results = [...curatedImageCollection.tech, ...curatedImageCollection.business];
  }

  res.json({
    images: results.map((url, index) => ({
      id: `unsplash-${index}-${Date.now()}`,
      url,
      source: 'Unsplash (Free Open Source Library)',
      author: 'Curated Open License Author'
    }))
  });
});

// 3. JWT AUTH SIMULATOR (Complete control over JWT schemas)
app.post('/api/auth/jwt-simulate', (req, res) => {
  const { header, payload, secret } = req.body;

  if (!payload || !secret) {
    return res.status(400).json({ error: 'Payload claims and Secret variables are mandatory.' });
  }

  try {
    // Generate simulated color chunks representing header, payload, signature
    const headerStr = Buffer.from(JSON.stringify(header || { alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payloadStr = Buffer.from(JSON.stringify(payload)).toString('base64url');
    
    // Simulate signature with simple hash
    const signatureStr = Buffer.from(`hmac256_mock_sig(${headerStr}.${payloadStr}.${secret})`).toString('base64url').slice(0, 32);
    const token = `${headerStr}.${payloadStr}.${signatureStr}`;

    // Add back to database sandbox logs
    inMemoryPostgres.logs.unshift({
      timestamp: new Date().toISOString(),
      type: 'JWT',
      message: `SIMULATED JWT: Token generated for ${payload.username || 'unidentified'} with Custom Secret.`
    });

    res.json({ 
      token, 
      parts: {
        header: headerStr,
        payload: payloadStr,
        signature: signatureStr
      } 
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. DATABASE SCRATCHPAD SQL SIMULATOR (PostgreSQL and Redis in-memory interactions)
app.post('/api/db/sandbox', (req, res) => {
  const { engine, query } = req.body;

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Query execution string is required.' });
  }

  const queryClean = query.trim();

  // Logging
  inMemoryPostgres.logs.unshift({
    timestamp: new Date().toISOString(),
    type: engine === 'postgres' ? 'SQL' : 'REDIS',
    message: `QUERY EXECUTED: ${queryClean.slice(0, 100)}`
  });

  if (engine === 'redis') {
    const parts = queryClean.split(/\s+/);
    const cmd = parts[0].toUpperCase();

    if (cmd === 'SET') {
      const key = parts[1];
      const val = parts.slice(2).join(' ').replace(/^["']|["']$/g, '');
      if (!key || !val) {
        return res.json({ success: false, error: 'REDIS syntax: SET <key> <value>' });
      }
      inMemoryRedis[key] = val;
      return res.json({ success: true, command: 'SET', result: { key, val }, fullStore: inMemoryRedis });
    }

    if (cmd === 'GET') {
      const key = parts[1];
      if (!key) {
        return res.json({ success: false, error: 'REDIS syntax: GET <key>' });
      }
      const val = inMemoryRedis[key] || null;
      return res.json({ success: true, command: 'GET', result: { [key]: val } });
    }

    if (cmd === 'KEYS' || cmd === 'KEYS *') {
      return res.json({ success: true, command: 'KEYS', result: Object.keys(inMemoryRedis) });
    }

    return res.json({ success: false, error: 'Supported Redis sandbox commands: GET <key>, SET <key> <value>, KEYS *' });
  }

  // Postgres Simulator
  try {
    const upperQuery = queryClean.toUpperCase();
    
    if (upperQuery.startsWith('SELECT * FROM USERS')) {
      return res.json({ success: true, rows: inMemoryPostgres.users, rowsAffected: inMemoryPostgres.users.length });
    }
    
    if (upperQuery.startsWith('SELECT * FROM PROJECTS')) {
      return res.json({ success: true, rows: inMemoryPostgres.projects, rowsAffected: inMemoryPostgres.projects.length });
    }

    if (upperQuery.startsWith('SELECT * FROM LOGS') || upperQuery.startsWith('SELECT * FROM SYSTEM_LOGS')) {
      return res.json({ success: true, rows: inMemoryPostgres.logs, rowsAffected: inMemoryPostgres.logs.length });
    }

    if (upperQuery.startsWith('INSERT INTO USERS')) {
      // Simulate simple insert parse
      // INSERT INTO users (username, email, role) VALUES ('alice', 'alice@test.com', 'user')
      const matches = queryClean.match(/VALUES\s*\(([^)]+)\)/i);
      if (matches) {
        const valuesRaw = matches[1].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
        const [username, email, role] = valuesRaw;
        
        const newUser = {
          id: inMemoryPostgres.users.length + 1,
          username: username || 'new_user',
          email: email || 'user@datacraft.dev',
          role: role || 'developer',
          credits: 10,
          active: true
        };
        inMemoryPostgres.users.push(newUser);
        return res.json({ success: true, rowsAffected: 1, query: queryClean, inserted: newUser });
      }
    }

    if (upperQuery.startsWith('UPDATE USERS')) {
      // Simulate a credits boost setting for simple dashboard demo
      inMemoryPostgres.users = inMemoryPostgres.users.map(u => ({ ...u, credits: u.credits + 10 }));
      return res.json({ success: true, rowsAffected: inMemoryPostgres.users.length, message: 'Simulated credit parameters updated globally!' });
    }

    return res.json({ 
      success: false, 
      error: 'SQL simulator supports: SELECT * FROM users | SELECT * FROM projects | SELECT * FROM logs | INSERT INTO users (username, email, role) VALUES (...) | UPDATE users ...' 
    });

  } catch (err: any) {
    res.json({ success: false, error: err.message });
  }
});

// Serve DB logs as analytical stream
app.get('/api/db/logs', (req, res) => {
  res.json({ logs: inMemoryPostgres.logs });
});

// Setup Vite Dev server / Serves Production Build Frontend
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const port = 3000;

  if (!isProd) {
    console.log('Spawning Vite Dev Server in custom middleware mode...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    
    app.use(vite.middlewares);
  } else {
    // Serve production static folder
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server executing securely at http://localhost:${port}`);
  });
}

startServer();
