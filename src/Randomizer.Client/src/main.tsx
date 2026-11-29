import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { RouterProvider, createRouter } from '@tanstack/react-router'

// Import the generated route tree
import { routeTree } from './routeTree.gen'
import { AuthProviderContext, useAuth } from './features/auth/auth-provider'
import { Anchor, createTheme, Loader, MantineProvider } from '@mantine/core'

import '@fortawesome/fontawesome-svg-core/styles.css'
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { Notifications } from '@mantine/notifications'

const router = createRouter({
	routeTree,
	context: {
		isAuthenticated: false,
		isVerified: false,
		isInitialLoading: true,
	}
})
declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router
	}
}

const theme = createTheme({
	cursorType: 'pointer',
	components: {
		Anchor: Anchor.extend({
			defaultProps: {
				underline: 'always'
			},
		}),
	},
});

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AuthProviderContext>
			<MantineProvider theme={theme}>
				<Notifications />
				<CustomRouterProvider />
			</MantineProvider>
		</AuthProviderContext>
	</StrictMode>,
)

function CustomRouterProvider() {
	const auth = useAuth();

	if (!auth || auth.isInitialLoading) {
		return (
			<Loader size='xl' variant='dots' style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
		)
	}

	return <RouterProvider router={router} context={{
		isAuthenticated: !!auth.user,
		isVerified: !!auth.user?.emailVerified,
		isInitialLoading: auth.isInitialLoading,
	}} />
}