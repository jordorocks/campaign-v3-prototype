import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { runBrandApplicator } from '../agents/brand-applicator';
import { config } from '../config';
import { mockTemplates, mockApplyBrand } from '../mock-data/templates';

const app = new Hono();

// Get all templates
app.get('/', async (c) => {
  return c.json({
    templates: mockTemplates,
  });
});

// Get single template
app.get('/:id', async (c) => {
  const templateId = parseInt(c.req.param('id'), 10);
  const template = mockTemplates.find((t) => t.id === templateId);

  if (!template) {
    return c.json({ error: 'TEMPLATE_NOT_FOUND' }, 404);
  }

  return c.json({ template });
});

// Apply brand to template
const applyBrandSchema = z.object({
  venueId: z.number(),
});

app.post(
  '/:id/apply-brand',
  zValidator('json', applyBrandSchema),
  async (c) => {
    const templateId = parseInt(c.req.param('id'), 10);
    const { venueId } = c.req.valid('json');

    console.log(`Applying brand to template ${templateId} for venue ${venueId}`);

    try {
      // Use mock mode if no API key
      if (config.useMockMode) {
        const result = await mockApplyBrand(templateId, venueId);
        return c.json(result);
      }

      // Run the brand applicator agent
      const result = await runBrandApplicator({
        templateId,
        venueId,
      });

      return c.json({
        success: true,
        html: result.html,
        css: result.css,
        appliedBrand: result.appliedBrand,
      });
    } catch (error) {
      console.error('Brand application failed:', error);

      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      if (errorMessage.includes('BRAND_NOT_FOUND')) {
        return c.json(
          {
            error: 'BRAND_REQUIRED',
            message: 'Please set up your brand before applying it to templates',
            setupUrl: '/settings/brand',
          },
          400
        );
      }

      return c.json(
        {
          error: 'BRAND_APPLICATION_FAILED',
          message: 'Could not apply brand. Please try again.',
        },
        500
      );
    }
  }
);

export const templateRoutes = app;
