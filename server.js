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
  summitType: 'https://summit.spatialgineers.com/holo/summitType.png',
  etchCircuit: 'https://summit.spatialgineers.com/pilot/tex/etch/circuito.png',
  etchHexShield: 'https://summit.spatialgineers.com/pilot/tex/etch/escudo-hex.png',
  etchHolodeck: 'https://summit.spatialgineers.com/pilot/tex/etch/holodeck.png',
  etchHudPanel: 'https://summit.spatialgineers.com/pilot/tex/etch/panel-hud.png',
  etchBolts: 'https://summit.spatialgineers.com/pilot/tex/etch/rayos.png',
  etchEnergyNet: 'https://summit.spatialgineers.com/pilot/tex/etch/red-de-energia.png',
  sixPillarsCrest: 'https://summit.spatialgineers.com/pilot/tex/los-seis-pilares.png'
});

const MODEL_ASSET_URLS = Object.freeze({
  sgxIcon: 'https://cdn.spatialgineers.com/3D%20Branding/SGX%20Icon.glb',
  guildSeal: 'https://cdn.spatialgineers.com/3D%20Branding/Sgxgs%201.glb',
  story: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/Story%20opt.glb',
  showcase: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/Showcase%20opt.glb',
  spark: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/Spark%20Opt.glb',
  stage: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/Stage%20opt.glb',
  system: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/System%20opt.glb',
  synthesize: 'https://cdn.spatialgineers.com/3D%20Branding/Pilares/Opt/Synthesize%20opt.glb',
  apexDrone: 'https://summit.spatialgineers.com/models/apex-drone.glb',
  highWrench: 'https://summit.spatialgineers.com/models/high-wrench.glb'
});

const VOICE_ASSET_URLS = Object.freeze({
  story: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-story-voz-highcoon.mp3',
  showcase: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-showcase-voz-highcoon.mp3',
  spark: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-spark-voz-highcoon.mp3',
  stage: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-stage-voz-highcoon.mp3',
  system: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-system-voz-highcoon.mp3',
  synthesize: 'https://summit.spatialgineers.com/audio/voces-pilares/sgx-synthesize-voz-highcoon.mp3'
});

const assetCache = new Map();

async function serveAllowlistedAsset(cachePrefix, mapObj, assetId, defaultContentType, res) {
  if (!Object.hasOwn(mapObj, assetId)) {
    return res.status(404).json({ error: 'Unknown asset' });
  }
  const cacheKey = `${cachePrefix}:${assetId}`;
  const cached = assetCache.get(cacheKey);
  if (cached) {
    res.setHeader('Content-Type', cached.contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(cached.buffer);
  }
  try {
    const upstream = await fetch(mapObj[assetId]);
    if (!upstream.ok) {
      return res.status(502).json({ error: 'Failed to load asset' });
    }
    const contentType = upstream.headers.get('content-type') || defaultContentType;
    const buffer = Buffer.from(await upstream.arrayBuffer());
    assetCache.set(cacheKey, { buffer, contentType });
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(buffer);
  } catch {
    return res.status(502).json({ error: 'Asset fetch error' });
  }
}

app.get('/api/mask-asset/:id', (req, res) =>
  serveAllowlistedAsset('mask', MASK_ASSET_URLS, String(req.params.id || ''), 'image/png', res)
);

app.get('/api/model-asset/:id', (req, res) =>
  serveAllowlistedAsset('model', MODEL_ASSET_URLS, String(req.params.id || ''), 'model/gltf-binary', res)
);

app.get('/api/voice-asset/:id', (req, res) =>
  serveAllowlistedAsset('voice', VOICE_ASSET_URLS, String(req.params.id || ''), 'audio/mpeg', res)
);

app.use('/lib', express.static(path.join(__dirname, 'lib')));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`SGX.Synthesize Visualizer listening on http://${HOST}:${PORT}`);
});
