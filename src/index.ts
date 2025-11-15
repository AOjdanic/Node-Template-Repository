import express from 'express';
import { env } from './lib/env.ts';

import { exampleRoutes } from './routes/exampleRoutes.ts';

const app = express();

app.use('/', exampleRoutes);

app.listen(env.PORT, env.HOSTNAME, () => {
  console.log('server started');
});
