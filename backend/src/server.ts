import { createApp } from './app';
import { env } from './config/env';
import { checkDatabaseHealth } from './config/db';

const app = createApp();

app.listen(env.port, async () => {
  const db = await checkDatabaseHealth();
  console.log(`K.M Borewells API running on http://localhost:${env.port} (${env.nodeEnv})`);
  console.log(`Database status: ${db.connected ? 'CONNECTED' : 'NOT CONNECTED'} — ${db.message}`);
});
