import { z } from 'zod';

const envSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
  PORT: z.string().default('3001'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

// Load environment variables
const env = envSchema.safeParse(process.env);

if (!env.success) {
  console.warn('Warning: Missing environment variables');
  console.warn('Required: ANTHROPIC_API_KEY');
  console.warn('Using mock mode for demo purposes');
}

export const config = {
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  useMockMode: !process.env.ANTHROPIC_API_KEY,
};

export const isProduction = config.nodeEnv === 'production';
export const isDevelopment = config.nodeEnv === 'development';
