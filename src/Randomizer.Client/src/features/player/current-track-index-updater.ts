import { usePutApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer, useSetGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerQueryData, type getApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerResponseSuccess } from "../../gen";
import { useAuth } from "../auth/auth-provider";

export function updateTrackIndex(data: getApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerResponseSuccess, operation: (old: number) => number) {
	let newIndex = operation(data.data.currentTrackIndex)
	if (newIndex >= data.data.tracks.length) {
		newIndex = 0
	}
	if (newIndex < 0) {
		newIndex = data.data.tracks.length
	}
	data.data.currentTrackIndex = newIndex
	return data
}

export function useTrackIndexIterator(playlistSetId: string, data: getApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerResponseSuccess) {
	const auth = useAuth()
	const updateRawQuery = useSetGetApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayerQueryData()
	const mutator = usePutApiV1UsersUserIdPlaylistSetsPlaylistSetIdPlayer()

	const iterator = async (operation: (old: number) => number) => {
		updateTrackIndex(data, operation)
		await mutator.mutateAsync({
			playlistSetId: playlistSetId,
			userId: auth?.user?.uid ?? '',
			data: {
				currentTrackIndex: data.data.currentTrackIndex,
				seed: data.data.seed
			}
		}, {
			onSuccess: () => {
				updateRawQuery(
					auth?.user?.uid ?? '',
					playlistSetId,
					() => data,
					false
				)
			}
		})
	}
	return {
		iterator
	}
}