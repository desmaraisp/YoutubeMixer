import { defineConfig } from 'orval';

export default defineConfig({
	randomizer: {
		output: {
			mode: 'tags-split',
			target: 'src/gen/randomizer.ts',
			schemas: 'src/gen/model',
			client: 'react-query',
			mock: true,
			override: { 
				query: {
					useInvalidate: true
				},
				mutator: { path: './src/features/auth/authorized-fetch.ts' }
			}
		},
		input: {
			target: './openapi.json',
		},
	},
});