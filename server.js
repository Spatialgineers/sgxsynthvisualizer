import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MASK_ASSET_URLS = Object.freeze({
  story: 'https://summit.spatialgineers.com/holo/story.png',
  showcase: 'https://summit.spatialgineers.com/holo/showcase.png',
  spark: 'https://summit.spatialgineers.com/holo/spark.png',
  stage: 'https://summit.spatialgineers.com/holo/stage.png',
  system: 'https://summit.spatialgineers.com/holo/system.png',
  synthesize: 'https://summit.spatialgineers.com/holo/synthesize.png',
  sgxLogo: 'https://summit.spatialgineers.com/holo/sgxLogo.png',
  guild: 'https://summit.spatialgineers.com/holo/guild.png',
  guildColor: 'https://cdn.spatialgineers.com/Branding/Guild/Guild%20color.png',
  bolt: 'https://summit.spatialgineers.com/holo/bolt.png',
  gear: 'https://summit.spatialgineers.com/holo/gear.png',
  gearG: 'https://summit.spatialgineers.com/holo/gearG.png',
  summitIcon: 'https://summit.spatialgineers.com/holo/summitIcon.png',
  summitType: 'https://summit.spatialgineers.com/holo/summitType.png'
});

const maskCache = new Map();

app.get('/api/mask-asset/:id', async (req, res) => {
  const assetId = String(req.params.id || '');
  if (!Object.hasOwn(MASK_ASSET_URLS, assetId)) {
    return res.status(404).json({ error: 'Unknown mask asset' });
  }

  const cached = maskCache.get(assetId);
  if (cached) {
    res.setHeader('Content-Type', cached.contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(cached.buffer);
  }

  try {
    const upstream = await fetch(MASK_ASSET_URLS[assetId]);
    if (!upstream.ok) {
      return res.status(502).json({ error: 'Failed to load mask asset' });
    }
    const contentType = upstream.headers.get('content-type') || 'image/png';
    const buffer = Buffer.from(await upstream.arrayBuffer());
    maskCache.set(assetId, { buffer, contentType });
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(buffer);
  } catch {
    return res.status(502).json({ error: 'Mask asset fetch error' });
  }
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`SGX.Synthesize Visualizer listening on http://${HOST}:${PORT}`);
});
