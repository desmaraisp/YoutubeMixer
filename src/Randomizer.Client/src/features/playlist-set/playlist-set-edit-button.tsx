import type { GetPlaylistSetApiModel } from "../../gen/model";
import { ActionIcon } from '@mantine/core'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { Link } from "@tanstack/react-router";

export function PlaylistSetEditButton({ playlistSet }: { playlistSet: GetPlaylistSetApiModel }) {
	const title = `Edit playlist ${playlistSet.playlistSetName}`

	return <>
		<ActionIcon
			variant="subtle"
			title={title}
			aria-label={title}
			renderRoot={(props) => <Link to="/playlist-sets/$playlistSetId" params={{ playlistSetId: playlistSet.playlistSetId }} {...props} />}
		>
			<FontAwesomeIcon icon={faEdit} />
		</ActionIcon>
	</>

}