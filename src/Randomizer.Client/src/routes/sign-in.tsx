import { Anchor, Divider, Stack } from '@mantine/core'
import { Link, createFileRoute } from '@tanstack/react-router'
import { EmailSignIn } from '../features/auth/email-auth/sign-in-form'

export const Route = createFileRoute('/sign-in')({
	component: AuthPage,
})

function AuthPage() {
	return (
		<>
			{/* <SocialAuth /> */}
			<Divider my='lg' />
			<EmailSignIn />
			<Stack align='center' mt='md'>
				<Anchor renderRoot={(props) => <Link to="/sign-up" {...props} />}>Don&apos;t have an account?</Anchor>
				<Anchor renderRoot={(props) => <Link to="/forgot-password" {...props} />}>Forgot password?</Anchor>
			</Stack>
		</>
	)
}
