import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { RouterProvider, createRouter } from '@tanstack/react-router'

// Import the generated route tree
import { routeTree } from './routeTree.gen'
import { AuthProviderContext, useAuth } from './features/auth/auth-provider'
import { Anchor, createTheme, Loader, MantineProvider } from '@mantine/core'
import { type ProblemDetails, type ValidationProblemDetails } from './gen/model'
import '@fortawesome/fontawesome-svg-core/styles.css'
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { notifications, Notifications } from '@mantine/notifications'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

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

const queryClient = new QueryClient({
	defaultOptions: {
		mutations: {
			onError(error) {
				let message = null
				const validationProblemDetails = error as unknown as { status: number, data: ValidationProblemDetails }
				if (validationProblemDetails.data.errors) {
					message = validationProblemDetails.data.title
				}

				const problemDetails = error as unknown as { status: number, data: ProblemDetails }
				if (problemDetails.data.detail) {
					message = problemDetails.data.detail ?? problemDetails.data.title
				}

				notifications.show({
					title: 'Something went wrong',
					message: message,
					color: 'red'
				})
			},
		}
	}
})

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AuthProviderContext>
			<QueryClientProvider client={queryClient}>
				<MantineProvider theme={theme}>
					<Notifications />
					<CustomRouterProvider />
				</MantineProvider>
			</QueryClientProvider>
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