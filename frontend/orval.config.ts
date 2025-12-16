import { defineConfig } from 'orval';

export default defineConfig({
  'auth': {
    output: {
      target: './src/api/swagger/auth/client.ts',
      mode: 'split',
    },
    input: './auth-api.json',
  },
});