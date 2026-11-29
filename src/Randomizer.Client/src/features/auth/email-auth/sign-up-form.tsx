import { createUserWithEmailAndPassword } from "@firebase/auth"
import { Card, Stack, TextInput, Button, PasswordInput } from "@mantine/core"
import { useForm } from "@mantine/form"
import { useRouter } from "@tanstack/react-router"
import { useCallback } from "react"
import { auth } from "../firebase-auth"
import { notifications } from "@mantine/notifications"
import { FirebaseError } from "@firebase/app"


type FormType = {
	email: string
	password: string
	passwordConfirmation: string
}

export function EmailSignUp() {
	const form = useForm<FormType>({
		validate: {
			passwordConfirmation: (value, values) => value !== values.password ? 'Passwords did not match' : null
		}
	})
	const router = useRouter()

	const handler = useCallback(async (data: FormType) => {
		try {
			await createUserWithEmailAndPassword(
				auth,
				data.email,
				data.password
			)
			router.navigate({
				to: "/signup-verify",
				reloadDocument: true,
			})
		}

		catch (e) {
			if (e instanceof FirebaseError && e.code === "auth/user-not-found") {
				form.setFieldError('email', 'Invalid email')
				return
			}

			if (e instanceof FirebaseError && e.code === "auth/wrong-password") {
				form.setFieldError('password', 'Invalid password')
				return
			}

			console.error(e)
			notifications.show({
				title: 'Something went wrong',
				message: e instanceof Error ? e.message : 'Unknown error',
				color: 'red',
			})
		}

	}, [form, router])

	return (
		<Card withBorder>
			<form onSubmit={form.onSubmit(handler)}>
				<Stack>
					<TextInput type="email" label="Email" {...form.getInputProps("email")} />
					<PasswordInput label="Password" {...form.getInputProps("password")} />
					<PasswordInput label="Confirm password" {...form.getInputProps("passwordConfirmation")} />
					<Button type='submit'>Sign up</Button>
				</Stack>
			</form>
		</Card>
	)
}
