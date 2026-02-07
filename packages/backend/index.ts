import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import router from './routes/skills';
import { swaggerDef } from './config/swaggerJson';
import { koaSwagger } from 'koa2-swagger-ui';
import { errorHandler } from './middleware/errorHandler';

const app = new Koa();

// Error handling (first in chain to catch all errors)
app.use(errorHandler);

// Middleware
app.use(cors());
app.use(bodyParser());

// Setup Swagger UI middleware
const swaggerUI = koaSwagger({
  routePrefix: '/api-docs', // The route where swagger will be served
  swaggerOptions: {
    spec: swaggerDef, // Our OpenAPI specification object
    validatorUrl: null, // Disable swagger spec validation
  }
});

app.use(swaggerUI);

// Routes
app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
  console.log(`Interactive Swagger UI available at http://localhost:${PORT}/api-docs`);
});

export default app;