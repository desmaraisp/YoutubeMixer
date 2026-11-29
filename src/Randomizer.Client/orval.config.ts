import { defineConfig } from 'orval';

export default defineConfig({
  randomizer: {
    output: {
      mode: 'tags-split',
      target: 'src/gen/randomizer.ts',
      schemas: 'src/gen/model',
      client: 'react-query',
      mock: true,
    },
    input: {
      target: './openapi.json',
    },
  },
});