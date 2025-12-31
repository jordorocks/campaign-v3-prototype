import { Hono } from 'hono';
import { mockVenues, mockInsights, mockBrands } from '../mock-data/venues';

const app = new Hono();

// Get venue
app.get('/:id', async (c) => {
  const venueId = parseInt(c.req.param('id'), 10);
  const venue = mockVenues.find((v) => v.id === venueId);

  if (!venue) {
    return c.json({ error: 'VENUE_NOT_FOUND' }, 404);
  }

  return c.json({ venue });
});

// Get venue insights
app.get('/:id/insights', async (c) => {
  const venueId = parseInt(c.req.param('id'), 10);
  const insights = mockInsights.filter((i) => i.venueId === venueId);

  return c.json({ insights });
});

// Get venue brand
app.get('/:id/brand', async (c) => {
  const venueId = parseInt(c.req.param('id'), 10);
  const brand = mockBrands.find((b) => b.venueId === venueId);

  if (!brand) {
    return c.json(
      {
        error: 'BRAND_NOT_FOUND',
        message: 'No brand data found for this venue',
      },
      404
    );
  }

  return c.json({ brand: brand.data });
});

// Get venue context
app.get('/:id/context', async (c) => {
  const venueId = parseInt(c.req.param('id'), 10);
  const venue = mockVenues.find((v) => v.id === venueId);

  if (!venue) {
    return c.json({ error: 'VENUE_NOT_FOUND' }, 404);
  }

  return c.json({
    context: {
      tone: venue.tone,
      description: venue.description,
      factualStatements: venue.factualStatements,
    },
  });
});

// Get venue link settings
app.get('/:id/links', async (c) => {
  const venueId = parseInt(c.req.param('id'), 10);
  const venue = mockVenues.find((v) => v.id === venueId);

  if (!venue) {
    return c.json({ error: 'VENUE_NOT_FOUND' }, 404);
  }

  return c.json({
    links: venue.links,
  });
});

export const venueRoutes = app;
