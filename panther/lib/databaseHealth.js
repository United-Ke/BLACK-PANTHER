import { Pool } from 'pg';

const DATABASE_URL = String(process.env.DATABASE_URL || '').trim();
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
const CHECK_TIMEOUT_MS = 10_000;

let healthPool;
let healthCheckTimer;

function getHealthPool() {
  if (!healthPool) {
    healthPool = new Pool({
      connectionString: DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      connectionTimeoutMillis: CHECK_TIMEOUT_MS,
      idleTimeoutMillis: CHECK_INTERVAL_MS,
      max: 1,
      keepAlive: true,
      keepAliveInitialDelayMillis: CHECK_TIMEOUT_MS,
      allowExitOnIdle: true,
    });

    healthPool.on('error', (error) => {
      console.error('[DATABASE] Aiven pool error:', error.message);
    });
  }

  return healthPool;
}

async function checkDatabase() {
  if (!DATABASE_URL) {
    return false;
  }

  let client;

  try {
    client = await getHealthPool().connect();
    await client.query('SELECT 1');

    console.log('[DATABASE] Aiven PostgreSQL connection healthy.');
    return true;
  } catch (error) {
    console.error('[DATABASE] Connection failed:', error.message);
    return false;
  } finally {
    client?.release();
  }
}

export function startDatabaseHealthCheck() {
  if (!DATABASE_URL) {
    console.log('[DATABASE] DATABASE_URL is not configured; health check disabled.');
    return;
  }

  if (healthCheckTimer) {
    return;
  }

  // Check immediately when the bot starts, then every six hours.
  void checkDatabase();
  healthCheckTimer = setInterval(() => {
    void checkDatabase();
  }, CHECK_INTERVAL_MS);
  healthCheckTimer.unref?.();
}

export { checkDatabase };
