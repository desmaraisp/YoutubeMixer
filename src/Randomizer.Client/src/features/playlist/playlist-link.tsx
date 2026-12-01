import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpotify, faYoutube } from "@fortawesome/free-brands-svg-icons";
import type { GetLocalPlaylistMetadataApiModel } from "../../gen/model";
import { Anchor } from "@mantine/core";

const YoutubePrefix = "https://www.youtube.com/playlist?list="
const SpotifyPrefix = "https://open.spotify.com/playlist/"

export function PlaylistLink({ Playlist }: { Playlist: GetLocalPlaylistMetadataApiModel }) {
	const icon = Playlist.musicProvider === 'Youtube' ? faYoutube : faSpotify;
	const linkPrefix = Playlist.musicProvider === 'Youtube' ? YoutubePrefix : SpotifyPrefix;

	return <div style={{ height: "20px" }}>
		<Anchor target='_blank' href={`${linkPrefix}${Playlist.remotePlaylistId}`}>
			<FontAwesomeIcon icon={icon} />
		</Anchor>
	</div>;
}