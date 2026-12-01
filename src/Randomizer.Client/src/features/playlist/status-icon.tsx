import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { GetLocalPlaylistMetadataApiModel } from "../../gen/model";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "@mantine/core";

export function StatusIcon({ playlist }: { playlist: GetLocalPlaylistMetadataApiModel }) {
	return <Tooltip label={`Playlist '${playlist.playlistName}' is used by ${playlist.usedByPlaylistSets} playlist sets.`}>
		<FontAwesomeIcon
			icon={playlist.usedByPlaylistSets === 0 ? faXmark : faCheck}
		/>
	</Tooltip>
}