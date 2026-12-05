import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { useAuth } from '../features/auth/auth-provider'
import { sendEmailVerification, type User } from '@firebase/auth'
import { Card, Stack, TextInput, Button } from '@mantine/core'
import { useCallback, useEffect } from 'react'
import { ShowError } from '../features/error-handler/error-handler'

export const Route = createFileRoute('/signup-verify')({
	component: RouteComponent,
	beforeLoad: ({ context }) => {
		if (!context.isAuthenticated) {
			throw redirect({
				to: '/sign-in'
			})
		}

		if (context.isVerified) {
			throw redirect({
				to: '/'
			})
		}
	}
})

function RouteComponent() {
	const auth = useAuth();
	const user = auth?.user;
	const reload = auth?.reload;
	const router = useRouter()

	const verify = useCallback(async (user: User) => {
		try {
			await sendEmailVerification(user);
		}
		catch (e) {
			ShowError(e)
		}
	}, []);

	useEffect(() => {
		if (!reload || !user || user.emailVerified) {
			return;
		}

		let isReloading = false;
		const id = setInterval(async () => {
			if (isReloading) return;

			isReloading = true;
			try {
				await auth.user?.reload();

				if (auth.user?.emailVerified) {
					await auth.user.getIdToken(true)
					auth.reload()
					router.navigate({to: "/"})
				}
			} catch (e) {
				ShowError(e);
			} finally {
				isReloading = false;
			}
		}, 2000);

		return () => clearInterval(id);
	}, [auth, reload, router, user]);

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
