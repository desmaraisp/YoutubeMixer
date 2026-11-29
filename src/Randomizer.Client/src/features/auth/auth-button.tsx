import { Anchor, Button } from '@mantine/core';
import { useAuth } from './auth-provider';
import { Link, useRouter } from '@tanstack/react-router';
import { auth } from './firebase-auth';

export function AuthButton() {
	const user = useAuth();
	const router = useRouter();

	if (!user?.user) return <Anchor mx='sm' underline='never' renderRoot={(props) => <Link to="/sign-in" {...props} />}>Sign in</Anchor>;

	return <Button onClick={async () => {
		await auth.signOut()
		router.navigate({
			to: "/",
		})
	}}>Sign Out</Button>;
}
