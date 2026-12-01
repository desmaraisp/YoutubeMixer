import { schemaResolver, useForm } from "@mantine/form";
import { Text, Button, Card, Select, Stack, TextInput } from "@mantine/core";
import { MusicProvider, type GetRemotePlaylistApiModel, type PlaylistTrackApiModel, type ProblemDetails } from "../../gen/model";
import { getApiV1RemotePlaylists, invalidateGetApiV1UsersUserIdLocalPlaylists, usePostApiV1UsersUserIdLocalPlaylists } from "../../gen";
import { useState } from "react";
import { useAuth } from "../auth/auth-provider";
import { notifications } from "@mantine/notifications";
import { useQueryClient } from "@tanstack/react-query";
import { GetApiV1RemotePlaylistsQueryParams } from "../../gen/zod";
import { z } from 'zod'
type RemotePlaylistModel = z.infer<typeof GetApiV1RemotePlaylistsQueryParams>


export function RemotePlaylistImportForm() {
	const auth = useAuth();
	const queryClient = useQueryClient()
	const postMutation = usePostApiV1UsersUserIdLocalPlaylists()
	const [pendingPlaylist, setPendingPlaylist] = useState<GetRemotePlaylistApiModel | null>(null)

	const fetchForm = useForm<RemotePlaylistModel>({
		validate: schemaResolver(GetApiV1RemotePlaylistsQueryParams),
		initialValues: {
			musicProvider: MusicProvider.Spotify,
			playlistId: '',
		}
	})
	const fetchFormHandler = async (data: RemotePlaylistModel) => {
		try {
			const result = await getApiV1RemotePlaylists({
				musicProvider: data.musicProvider,
				playlistId: data.playlistId
			})

			if (result.status === 200) {
				setPendingPlaylist(result.data)
				return
			}
		} catch (e) {
			const problemDetails = e as unknown as { status: number, data: ProblemDetails }
			if (problemDetails.status === 404) {
				fetchForm.setFieldError('playlistId', 'Playlist not found')
				return
			}

			notifications.show({
				title: 'Something went wrong.',
				message: problemDetails.data.title ?? '',
				color: "red"
			})
		}
	}

	return (
		<>
			<Card withBorder>
				{
					pendingPlaylist === null ?
						<form onSubmit={fetchForm.onSubmit(fetchFormHandler)}>
							<Stack>
								<TextInput label="Playlist Id" {...fetchForm.getInputProps("playlistId")} />
								<Select
									clearable
									{...fetchForm.getInputProps("musicProvider")}
									data={Object.keys(MusicProvider)}
								/>

								<Button type='submit'>Submit</Button>
							</Stack>
						</form> :
						<Stack>
							<Text>
								{
									`Importing a playlist '${pendingPlaylist.playlistName}' from ${pendingPlaylist?.musicProvider}`
								}
							</Text>
							<Text>
								{
									`${pendingPlaylist?.tracks.length} tracks found`
								}
							</Text>

							<Button onClick={() => { setPendingPlaylist(null) }}>Cancel</Button>
							<Button loading={postMutation.isPending} onClick={async () => {
								postMutation.mutate({
									userId: auth?.user?.uid ?? '',
									data: {
										musicProvider: pendingPlaylist.musicProvider,
										playlistName: pendingPlaylist.playlistName,
										remotePlaylistId: pendingPlaylist.playlistId,
										tracks: pendingPlaylist.tracks.map<PlaylistTrackApiModel>(x => ({
											remoteTrackId: x.remoteTrackId,
											trackName: x.trackName
										}))
									}
								}, {
									onSuccess: async () => {
										setPendingPlaylist(null)
										await invalidateGetApiV1UsersUserIdLocalPlaylists(queryClient, auth?.user?.uid ?? '')
									}
								})
							}}>Accept new playlist</Button>
						</Stack>
				}
			</Card>
		</>
	)
}