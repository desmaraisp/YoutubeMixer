import { notifications } from "@mantine/notifications"
import type { ProblemDetails, ValidationProblemDetails } from "../../gen/model"

export function ShowError(error: unknown) {
	console.error(error)
	let message = null
	const validationProblemDetails = error as { status: number, data?: ValidationProblemDetails }
	const problemDetails = error as { status: number, data?: ProblemDetails }

	if (validationProblemDetails?.data?.errors) {
		message = validationProblemDetails.data.detail ?? validationProblemDetails.data.title
	}
	else if (problemDetails?.data?.detail) {
		message = problemDetails.data.detail ?? problemDetails.data.title
	}
	else if (error instanceof Error) {
		message = error.message
	}

	notifications.show({
		title: 'Something went wrong',
		message: message ?? 'Unknown error',
		color: 'red'
	})
}