import { Card, Group, Loader, Table, Text } from "@mantine/core";
import { useGetApiV1UsersUserIdPlaylistSets } from "../../gen";
import { useAuth } from "../auth/auth-provider";
import { notifications } from "@mantine/notifications";
import { PlaylistSetAddButton } from "./playlist-set-add-button";
import { PlaylistSetNameDisplay } from "./playlist-set-name-display";
import { PlaylistSetDeleteButton } from "./playlist-set-delete-button";

export function PlaylistSetsTable() {
	const auth = useAuth()
	const playlistSetsFetcher = useGetApiV1UsersUserIdPlaylistSets(auth?.user?.uid ?? '')

	if (playlistSetsFetcher.isLoading) {
		return <Loader />
	}

	if (playlistSetsFetcher.data?.status !== 200) {
		notifications.show({
			title: 'Something went wrong.',
			message: playlistSetsFetcher.data?.data.title,
			color: 'red'
		})
		return <Loader />
	}

	return <Card withBorder>
		<Table>
			<Table.Thead>
				<Table.Th>Playlist set name</Table.Th>
				<Table.Th aria-label="Playlists count" title="Playlists count" w={200}></Table.Th>
				<Table.Th w={0}>
					<PlaylistSetAddButton />
				</Table.Th>
			</Table.Thead>
			<Table.Tbody>
				{playlistSetsFetcher.data.data?.length === 0 ? (
					<Table.Tr>
						<Table.Td colSpan={3}>
							<Text ta="center" c="dimmed">
								Nothing to show here.
							</Text>
						</Table.Td>
					</Table.Tr>
				) : (
					playlistSetsFetcher.data.data.map(playlistSet => (
						<Table.Tr key={playlistSet.playlistSetId}>
							<Table.Td><PlaylistSetNameDisplay playlistSet={playlistSet} /></Table.Td>
							<Table.Td><Text size="xs" c='dimmed'>{PlaylistCountText(playlistSet.playlists.length)}</Text></Table.Td>
							<Table.Td>
								<Group preventGrowOverflow={false} wrap="nowrap" gap={15}>
									<PlaylistSetDeleteButton playlistSet={playlistSet} />
								</Group>
							</Table.Td>
						</Table.Tr>
					))
				)}
			</Table.Tbody>
		</Table>
	</Card>
}

function PlaylistCountText(count: number) {
	if (count === 0) {
		return 'This playlist set is empty.'
	}

	if (count === 1) {
		return 'This playlist set has 1 playlist.'
	}

	return `This playlist set has ${count} playlists.`
}