import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
	server: {
		proxy: {
			'/api': 'http://localhost:5296',
		},
	},
	build:{
		outDir: '../Randomizer.Api/wwwroot/react-app',
		emptyOutDir: true
	},
	plugins: [
		tanstackRouter({
			target: 'react',
			autoCodeSplitting: true,
		}),
		react(),
		babel({ presets: [reactCompilerPreset()] })
	],
})
