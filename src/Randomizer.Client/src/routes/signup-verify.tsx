import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuth } from '../features/auth/auth-provider'
import { sendEmailVerification, type User } from '@firebase/auth'
import { Card, Stack, TextInput, Button } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useCallback } from 'react'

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
			console.error(e)
			notifications.show({
				title: 'Something went wrong',
				message: e instanceof Error ? e.message : 'Unknown error',
				color: 'red',
			})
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
