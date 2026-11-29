import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  beforeLoad: ({context, location}) => {
	if(!context.isAuthenticated) {
		throw redirect({
			to: '/sign-in',
			search: {
				redirect: location.href
			}
		})
	}

	if(!context.isVerified) {
		throw redirect({
			to: '/signup-verify',
			search: {
				redirect: location.href
			}
		})
	}
  },
  component: () => <Outlet />,
})

