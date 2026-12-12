import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

const mockPlayer = {
  tag: '#MOCK123',
  name: 'Mock Player',
  trophies: 73456,
  iconUrl: 'https://cdn.brawlify.com/profile-icons/regular/28000000.png',
  brawlersInAcc: 92,
  gadgetsInAcc: 184,
  starPowersInAcc: 176,
  hyperChargesInAcc: 41,
  gearsInAcc: 142,
  buffiesInAcc: 25,
};

app.get('/brawlers', (req, res) => {
  res.json({
    brawlersInGame: 111,
    gadgetsInGame: 222,
    starPowersInGame: 222,
    hyperChargesInGame: 111,
    gearsInGame: 670,
    buffiesInGame: 99,
  });
});

app.get('/player/:tag', async (req, res) => {
  res.json({ ...mockPlayer, tag: `#${req.params.tag}` });
});

app.listen(3000, () => {
});
