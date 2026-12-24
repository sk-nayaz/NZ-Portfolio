import express from 'express';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './app.js';

if (process.argv.includes('--serve-frontend')) {
  const frontendBuild = fileURLToPath(new URL('../../frontend/dist/', import.meta.url));
  const frontendIndex = join(frontendBuild, 'index.html');

  if (!existsSync(frontendIndex)) {
    console.error('Run npm run build from the portfolio folder before npm start.');
    process.exit(1);
  }

  app.use(express.static(frontendBuild));
  app.get('/{*path}', (request, response, next) => {
    if (extname(request.path) || !request.accepts('html')) return next();
    return response.sendFile(frontendIndex);
  });
}

const port = process.env.PORT || 3001;
const host = process.env.HOST || '127.0.0.1';
app.listen(port, host, () => {
  console.log(`Portfolio API listening at http://${host}:${port}`);
});
