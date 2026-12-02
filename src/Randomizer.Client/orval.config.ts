import { defineConfig } from 'orval';

export default defineConfig({
	randomizer: {
		output: {
			clean: true,
			mode: 'tags-split',
			target: 'src/gen/randomizer.ts',
			schemas: 'src/gen/model',
			client: 'react-query',
			mock: true,
			override: {
				query: {
					useSetQueryData: true,
					useInvalidate: true
				},
				mutator: { path: './src/features/auth/authorized-fetch.ts' }
			}
		},
		input: {
			target: './openapi.json',
		},
	},
	randomizerValidator: {
		output: {
			clean: true,
			mode: 'tags-split',
			target: './src/gen/zod',
			client: 'zod',
			override: {
				zod: {
					variant: 'mini',
					version: 4,
				},
			}
		},
		input: {
			target: './openapi.json',
		},
	},
});