import { ActionIcon } from "@mantine/core";
import { invalidateGetApiV1UsersUserIdLocalPlaylists, useDeleteApiV1UsersUserIdLocalPlaylistsPlaylistId } from "../../gen";
import { notifications } from "@mantine/notifications";
import { useQueryClient } from "@tanstack/react-query";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { GetLocalPlaylistMetadataApiModel } from "../../gen/model";
import { useAuth } from "../auth/auth-provider";

export function PlaylistDeleteButton({ playlist }: { playlist: GetLocalPlaylistMetadataApiModel }) {
	const mutator = useDeleteApiV1UsersUserIdLocalPlaylistsPlaylistId();
	const auth = useAuth();
	const queryClient = useQueryClient()
	const title = `Delete playlist '${playlist.playlistName}'`


	return <ActionIcon loading={mutator.isPending} variant="subtle" aria-label={title} title={title} onClick={async () => {
		mutator.mutate({
			playlistId: playlist.playlistId,
			userId: auth?.user?.uid ?? ""
		}, {
			onSuccess: async () => {
				await invalidateGetApiV1UsersUserIdLocalPlaylists(queryClient, auth?.user?.uid ?? '');
			},
			onError(error) {
				notifications.show({
					title: 'Something went wrong,',
					message: error.title,
					color: 'red'
				});
			},
		});
	}}>
		<FontAwesomeIcon
			icon={faTrash} />
	</ActionIcon>;
}

