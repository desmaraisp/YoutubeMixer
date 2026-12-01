import { ActionIcon } from "@mantine/core";
import { invalidateGetApiV1UsersUserIdPlaylistSets, useDeleteApiV1UsersUserIdPlaylistSetsPlaylistSetId } from "../../gen";
import { useQueryClient } from "@tanstack/react-query";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { GetPlaylistSetApiModel } from "../../gen/model";
import { useAuth } from "../auth/auth-provider";

export function PlaylistSetDeleteButton({ playlistSet, callback }: { playlistSet: GetPlaylistSetApiModel, callback?: () => Promise<void> }) {
	const mutator = useDeleteApiV1UsersUserIdPlaylistSetsPlaylistSetId();
	const auth = useAuth();
	const queryClient = useQueryClient()
	const title = `Delete playlist set '${playlistSet.playlistSetName}'`


	return <ActionIcon loading={mutator.isPending} variant="subtle" aria-label={title} title={title} onClick={async () => {
		await mutator.mutateAsync({
			playlistSetId: playlistSet.playlistSetId,
			userId: auth?.user?.uid ?? ""
		}, {
			onSuccess: async () => {
				await invalidateGetApiV1UsersUserIdPlaylistSets(queryClient, auth?.user?.uid ?? '');
				if (callback) callback()
			}
		});
	}}>
		<FontAwesomeIcon icon={faTrash} />
	</ActionIcon>

}

