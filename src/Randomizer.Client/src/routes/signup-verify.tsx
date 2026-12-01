import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuth } from '../features/auth/auth-provider'
import { sendEmailVerification, type User } from '@firebase/auth'
import { Card, Stack, TextInput, Button } from '@mantine/core'
import { useCallback } from 'react'
import { ShowError } from '../features/error-handler/error-handler'

export const Route = createFileRoute('/signup-verify')({
	component: RouteComponent,
	beforeLoad: ({ context, location }) => {
		if (!context.isAuthenticated) {
			throw redirect({
				to: '/sign-in',
				search: {
					redirect: location.href
				}
			})
		}

		if (context.isVerified) {
			throw redirect({
				to: '/',
				search: {
					redirect: location.href
				}
			})
		}
	}
})

function RouteComponent() {
	const auth = useAuth();
	const user = auth?.user;

	const verify = useCallback(async (user: User) => {
		try {
			await sendEmailVerification(user);
		}
		catch (e) {
			ShowError(e)
		}
	}, []);


	if (!user) {
		return <div>Loading...</div>
	}

	return <>
		<Card withBorder>
			<Stack>
				<TextInput label="Current email address" disabled value={user?.email ?? ''} />
				<Button type='submit' onClick={() => verify(user)}>
					(Re)send verification email
				</Button>
			</Stack>
		</Card>
	</>
}
