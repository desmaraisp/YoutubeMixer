import { schemaResolver, useForm } from "@mantine/form";
import { useAuth } from "../auth/auth-provider";
import type { UpdateOrCreatePlaylistSetApiModel } from "../../gen/model";
import { Button, Card, Stack, TextInput } from "@mantine/core";
import { invalidateGetApiV1UsersUserIdPlaylistSets, usePostApiV1UsersUserIdPlaylistSets } from "../../gen";
import { useQueryClient } from "@tanstack/react-query";
import { PostApiV1UsersUserIdPlaylistSetsBody } from "../../gen/zod";

export function PlaylistSetAddForm({ callback }: { callback: () => void }) {
	const auth = useAuth()
	const queryClient = useQueryClient()
	const mutator = usePostApiV1UsersUserIdPlaylistSets()
	const form = useForm<UpdateOrCreatePlaylistSetApiModel>({
		validate: schemaResolver(PostApiV1UsersUserIdPlaylistSetsBody),
		initialValues: {
			name: '',
			playlists: []
		}
	})

	const handler = async (values: UpdateOrCreatePlaylistSetApiModel) => {
		await mutator.mutateAsync({
			data: {
				name: values.name,
				playlists: []
			},
			userId: auth?.user?.uid ?? ''
		}, {
			onSuccess: async () => {
				await invalidateGetApiV1UsersUserIdPlaylistSets(queryClient, auth?.user?.uid ?? '');
				callback()
			}
		})
	}

	return <Card>
		<form onSubmit={form.onSubmit(handler)}>
			<Stack>
				<TextInput label="Playlist set name" {...form.getInputProps('name')} />
				<Button loading={mutator.isPending} type="submit">Add</Button>
			</Stack>
		</form>
	</Card>
}