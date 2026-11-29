import { createFileRoute, Link } from '@tanstack/react-router'
import { ForgotPasswordForm } from '../features/auth/email-auth/forgot-password-form'
import { Anchor, Stack } from '@mantine/core'

export const Route = createFileRoute('/forgot-password')({
	component: AuthPage,
})


export default function AuthPage() {
	return (
		<>
			<ForgotPasswordForm />
			<Stack align='center' mt='md'>
				<Anchor renderRoot={(props) => <Link to="/sign-in" {...props} />}>Back to sign in</Anchor>
			</Stack>
		</>
	)
}
