import { useCallback } from "react"
import { YoutubePlayer } from "./youtube/display"
import { type getApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerResponseSuccess } from "../../gen";
import { useTrackIndexIterator } from "./current-track-index-updater";

// function spotifyPlay(emb: EmbedController) {
// 	emb.play()
// }
async function youtubePlay(player: YT.Player, onEnded: () => Promise<void>) {
	if (player.getDuration() === 0) {
		await onEnded();
		return
	}

	player.playVideo()
}

export function PlayerMainDisplay({ data, playlistSetId }: { data: getApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerResponseSuccess, playlistSetId: string }) {
	const { iterator } = useTrackIndexIterator(playlistSetId, data)

	const onEnded = useCallback(async () => await iterator((old) => old + 1), [iterator])

	if (data.data.tracks.length == 0) {
		return <></>
	}
	const currentTrack = data.data.tracks[data.data.currentTrackIndex]

	// if (currentTrack.trackType === "Spotify") {
	// 	return (
	// 		<SpotifyPlayer uri={currentTrack.remoteTrackId}
	// 			onEnded={onEnded}
	// 			onReady={spotifyPlay}
	// 		/>
	// 	)
	// }


	return (
		<YoutubePlayer
			key={`${data.data.currentTrackIndex}:${currentTrack.remoteTrackId}`}
			uri={currentTrack.remoteTrackId}
			onEnded={onEnded}
			onReady={youtubePlay}
		/>
	)
}