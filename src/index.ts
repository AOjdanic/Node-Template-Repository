import express from 'express';
import { env } from './lib/env.ts';

const app = express();

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Hello there' });
});

app.listen(env.PORT, env.HOSTNAME, () => {
  console.log('server started');
});
