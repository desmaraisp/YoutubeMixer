import { useCallback, useContext } from "react"
import { SpotifyPlayer } from "./spotify/display"
import { YoutubePlayer } from "./youtube/display"
import type { EmbedController } from "spotify.d";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/auth-provider";
import { useGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer, usePutApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer, useSetGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerQueryData } from "../../gen";
import { updateTrackIndex } from "./current-track-index-updater";
import { ShowError } from "../error-handler/error-handler";
import { Loader } from "@mantine/core";

function spotifyPlay(emb: EmbedController) {
	emb.play()
}
function youtubePlay(player: YT.Player, onEnded: () => void) {
	if (player.getDuration() === 0) {
		onEnded();
		return
	}

	player.playVideo()
}

export function PlayerMainDisplay({ playlistSetId }: { playlistSetId: string }) {
	const auth = useAuth()
	const queryClient = useQueryClient()
	const updateRawQuery = useSetGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerQueryData()
	const fetcher = useGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer(auth?.user?.uid ?? '', playlistSetId)
	const mutator = usePutApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer()

	if (fetcher.isFetching) {
		return <Loader />
	}

	if (fetcher.data?.status !== 200) {
		ShowError(fetcher.data?.data)
		return <></>
	}
	const data = fetcher.data.data

	const onEnded = useCallback(async () => {
		const trackIndex = updateTrackIndex(data, (old => old + 1))
		await setCurrentTrackId(tracksList.at(trackIndex + 1)?.trackId ?? tracksList[0].trackId)
	}, [data])

	if (tracksList.length == 0) {
		return <></>
	}

	if (currentTrack.trackType === "Spotify") {
		return (
			<SpotifyPlayer uri={currentTrack.remoteTrackId}
				onEnded={onEnded}
				onReady={spotifyPlay}
			/>
		)
	}


	return (
		<YoutubePlayer uri={currentTrack.remoteTrackId}
			onEnded={onEnded}
			onReady={youtubePlay}
		/>
	)
}