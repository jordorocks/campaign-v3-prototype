import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { campaignRoutes } from './routes/campaign.routes';
import { templateRoutes } from './routes/template.routes';
import { venueRoutes } from './routes/venue.routes';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use(
  '*',
  cors({
    origin: ['http://localhost:3000'],
    credentials: true,
  })
);

// Health check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.route('/api/campaigns', campaignRoutes);
app.route('/api/templates', templateRoutes);
app.route('/api/venues', venueRoutes);

// Error handling
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json(
    {
      error: 'INTERNAL_ERROR',
      message:
        process.env.NODE_ENV === 'development'
          ? err.message
          : 'An unexpected error occurred',
    },
    500
  );
});

// Not found
app.notFound((c) => {
  return c.json({ error: 'NOT_FOUND', message: 'Endpoint not found' }, 404);
});

const port = parseInt(process.env.PORT || '3001', 10);

console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   Campaign V3 Backend Server                              ║
║   ────────────────────────────────────────────────────   ║
║                                                           ║
║   Server running on http://localhost:${port}                 ║
║                                                           ║
║   Endpoints:                                              ║
║   • POST /api/campaigns/ai-create                         ║
║   • POST /api/templates/:id/apply-brand                   ║
║   • POST /api/campaigns/:id/remix                         ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);

serve({
  fetch: app.fetch,
  port,
});
