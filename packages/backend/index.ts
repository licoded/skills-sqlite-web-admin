import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from './routes/skills';
import { swaggerDef } from './swaggerJson';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = new Koa();

// Middleware
app.use(cors());
app.use(bodyParser());

// Add route to serve OpenAPI spec
app.use(async (ctx, next) => {
  if (ctx.path === '/api-docs/openapi.json') {
    ctx.body = swaggerDef;
    ctx.set('Content-Type', 'application/json');
    return;
  }
  await next();
});

// Serve Swagger UI
app.use(async (ctx, next) => {
  if (ctx.path === '/api-docs' || ctx.path === '/api-docs/') {
    // Read swagger UI HTML and serve it
    try {
      // We'll generate a simple HTML page that loads Swagger UI from CDN and uses our API spec
      const swaggerHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Skills Management API - Documentation</title>
    <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.31.0/swagger-ui.css" />
    <style>
        html {
            box-sizing: border-box;
            overflow: -moz-scrollbars-vertical;
            overflow-y: scroll;
        }
        *, *:before, *:after {
            box-sizing: inherit;
        }
        body {
            margin: 0;
            background: #fafafa;
        }
    </style>
</head>
<body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.31.0/swagger-ui-bundle.js" crossorigin></script>
    <script>
        window.onload = function() {
            const ui = SwaggerUIBundle({
                url: '/api-docs/openapi.json', // Point to our API spec
                dom_id: '#swagger-ui',
                presets: [
                    SwaggerUIBundle.presets.apis,
                    SwaggerUIBundle.presets.standalone
                ]
            });
        };
    </script>
</body>
</html>`;

      ctx.body = swaggerHtml;
      ctx.type = 'text/html';
      return;
    } catch (error) {
      console.error('Error serving Swagger UI:', error);
    }
  }
  await next();
});

// Routes
app.use(router.routes());
app.use(router.allowedMethods());

// Error handling middleware (should come last)
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err: any) {
    console.error('Unhandled error:', err);
    ctx.status = err.status || 500;
    ctx.body = {
      success: false,
      message: err.message || 'Internal Server Error'
    };
    ctx.app.emit('error', err, ctx);
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
  console.log(`OpenAPI specification available at http://localhost:${PORT}/api-docs/openapi.json`);
  console.log(`Interactive Swagger UI available at http://localhost:${PORT}/api-docs`);
});

export default app;