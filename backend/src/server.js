import express from 'express';
import cors from 'cors';
import { PORT } from './config/config.js';
import { getPlayer } from './brawlAPI.js';
import { getBrawlersFromGame } from './brawlers.js';
import { getMaxBuffies } from './buffies.js';

const app = express();
app.use(cors());

const tagCache = new Map();
const brawlersCache = new Map();

app.get('/player/:tag', async (req, res) => {
  const tag = (req.params.tag || '').toUpperCase();
  const now = Date.now();
  const hit = tagCache.get(tag);

  if (hit && hit.expires > now) {
    return res.json(hit.data);
  }
  try {
    const raw = await getPlayer(tag);
    const data = {
      tag: raw.tag,
      name: raw.name,
      trophies: raw.trophies,
      iconUrl: `https://cdn.brawlify.com/profile-icons/regular/${raw.icon.id}.png`,
      brawlersInAcc: raw.brawlers.length,
      gadgetsInAcc: raw.brawlers.reduce((sum, brawler) => {
        return sum + brawler.gadgets.length;
      }, 0),
      starPowersInAcc: raw.brawlers.reduce((sum, brawler) => {
        return sum + brawler.starPowers.length;
      }, 0),
      hyperChargesInAcc: raw.brawlers.reduce((sum, brawler) => {
        return sum + brawler.hyperCharges.length;
      }, 0),
      gearsInAcc: raw.brawlers.reduce((sum, brawler) => {
        return sum + brawler.gears.length;
      }, 0),
      buffiesInAcc: raw.brawlers.reduce((sum, brawler) => {
        return sum + brawler.buffies.gadget + brawler.buffies.starPower + brawler.buffies.hyperCharge;
      }, 0),
    };
    tagCache.set(tag, { data, expires: now + 2 * 60 * 1000 });
    res.json(data);
  } catch {
    res.status(404).json({ error: 'Player not found' });
  }
});

app.get('/brawlers', async (req, res) => {
  try {
    const raw = await getBrawlersFromGame();
    const data = {
      brawlersInGame: raw.items.length,
      starPowersInGame: raw.items.reduce((sum, brawler) => {
        return sum + brawler.starPowers.length;
      }, 0),
      gadgetsInGame: raw.items.reduce((sum, brawler) => {
        return sum + brawler.gadgets.length;
      }, 0),
      hyperChargesInGame: raw.items.reduce((sum, brawler) => {
        return sum + brawler.hyperCharges.length;
      }, 0),
      gearsInGame: raw.items.reduce((sum, brawler) => {
        return sum + brawler.gears.length;
      }, 0),
      buffiesInGame: raw.items.reduce((sum, brawler) => {
        return sum + getMaxBuffies(brawler.id);
      }, 0),
    };
    res.json(data);
  } catch {
    res.status(404).json({ error: 'Brawlers not found' });
  }
});

app.listen(PORT, () => {
});
