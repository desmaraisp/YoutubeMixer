import type { GetPlaylistSetApiModel } from "../../gen/model";
import { ActionIcon, Group, Text, TextInput } from '@mantine/core'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { invalidateGetApiV1UsersUserIdPlaylistSets, usePutApiV1UsersUserIdPlaylistSetsPlaylistSetId } from "../../gen";
import { useAuth } from "../auth/auth-provider";
import { useQueryClient } from "@tanstack/react-query";

export function PlaylistSetNameDisplay({ playlistSet }: { playlistSet: GetPlaylistSetApiModel }) {
	const auth = useAuth()
	const queryClient = useQueryClient()
	const mutator = usePutApiV1UsersUserIdPlaylistSetsPlaylistSetId()

	return <EditablePlaylistName playlistSet={playlistSet} onRename={async (name) => {
		mutator.mutateAsync({
			data: {
				name: name,
				playlists: playlistSet.playlists.map(x => x.playlistId)
			},
			playlistSetId: playlistSet.playlistSetId,
			userId: auth?.user?.uid ?? ''
		}, {
			onSuccess: () => {
				invalidateGetApiV1UsersUserIdPlaylistSets(queryClient, auth?.user?.uid ?? '')
			}
		}
		)
	}} />
}

function EditablePlaylistName({
	playlistSet,
	onRename,
}: {
	playlistSet: GetPlaylistSetApiModel;
	onRename: (name: string) => Promise<void>;
}) {
	const [editing, setEditing] = useState(false);
	const [value, setValue] = useState(playlistSet.playlistSetName);

	const save = async () => {
		setEditing(false);

		if (value !== playlistSet.playlistSetName) {
			await onRename(value);
		}
	};

	return (
		<Group justify="space-between">
			{editing ? (
				<TextInput
					value={value}
					onChange={(e) => setValue(e.currentTarget.value)}
					onBlur={save}
					onKeyDown={(e) => {
						if (e.key === 'Enter') save();
						if (e.key === 'Escape') {
							setValue(playlistSet.playlistSetName);
							setEditing(false);
						}
					}}
					autoFocus
				/>
			) : (
				<>
					<Text truncate="end" maw="40vw">
						{playlistSet.playlistSetName}
					</Text>

					<ActionIcon
						variant="subtle"
						title="Edit playlist title"
						aria-label="Edit playlist title"
						onClick={() => setEditing(true)}
					>
						<FontAwesomeIcon icon={faEdit} />
					</ActionIcon>
				</>
			)}
		</Group>
	);
}