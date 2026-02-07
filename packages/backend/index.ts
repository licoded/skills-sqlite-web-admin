import Koa from 'koa';
import cors from 'koa-cors';
import bodyParser from 'koa-bodyparser';
import router from './routes/skills';
import { swaggerDef } from './swaggerDef';

const app = new Koa();

// Middleware
app.use(cors());
app.use(bodyParser());

// Add route to serve OpenAPI spec
app.use(async (ctx, next) => {
  if (ctx.path === '/api-docs/openapi.json') {
    ctx.body = swaggerDef;
    ctx.set('Content-Type', 'application/json');
    return; // Important to return early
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
});

export default app;