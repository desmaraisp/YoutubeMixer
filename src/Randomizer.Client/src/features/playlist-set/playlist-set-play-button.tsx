import { ActionIcon } from "@mantine/core";
import type { GetPlaylistSetApiModel } from "../../gen/model";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { Link } from "@tanstack/react-router";

export function PlaylistSetPlayButton({ playlistSet }: { playlistSet: GetPlaylistSetApiModel }) {
	const title = `Play playlist set.`

	return <ActionIcon
		title={title}
		variant="subtle"
		aria-label={title}
		renderRoot={(props) => <Link to="/playlist-sets/$playlistSetId/player" params={{ playlistSetId: playlistSet.playlistSetId }} {...props} />}
	>
		<FontAwesomeIcon icon={faPlay} />
	</ActionIcon>
}