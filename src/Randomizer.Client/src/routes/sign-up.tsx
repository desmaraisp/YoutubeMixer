import { Anchor, Divider, Stack } from '@mantine/core'
import { createFileRoute, Link } from '@tanstack/react-router'
import { EmailSignUp } from '../features/auth/email-auth/sign-up-form'

export const Route = createFileRoute('/sign-up')({
  component: AuthPage,
})


export default function AuthPage() {
	return (
		<>
			{/* <SocialAuth /> */}
			<Divider my='lg' />
			<EmailSignUp />
			<Stack align='center' mt='md'>
				<Anchor renderRoot={(props) => <Link to="/sign-in" {...props} />}>Already have an account?</Anchor>
			</Stack>
		</>
	)
}
