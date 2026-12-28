import express from 'express';
import next from 'next';
import { createApi } from './api';
import { getDatabase } from './database';

// Load .env before anything reads process.env (built into Node, no dotenv needed).
try {
  process.loadEnvFile();
} catch {
  // No .env file: fine if the variables are set some other way.
}

const isDevelopment = process.env.NODE_ENV !== 'production';
const port = Number(process.env.PORT ?? 3000);

const nextApp = next({ dev: isDevelopment });
const handleNextRequest = nextApp.getRequestHandler();

await nextApp.prepare();

const server = express();

// Express handles everything under /api ...
server.use('/api', createApi(getDatabase()));

// ... and Next.js handles every other request (pages, assets, hot reload).
server.all('/{*path}', (request, response) => handleNextRequest(request, response));

server.listen(port, () => {
  console.log(`Ready on http://localhost:${port}`);
});
