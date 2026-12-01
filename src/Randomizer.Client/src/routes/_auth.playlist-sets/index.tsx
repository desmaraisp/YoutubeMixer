import { Stack, Title } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'
import { PlaylistSetsTable } from '../../features/playlist-set/playlist-sets-table'

export const Route = createFileRoute('/_auth/playlist-sets/')({
	component: RouteComponent,
})

function RouteComponent() {
	return <>
		<Title>Playlist Sets</Title>
		<Stack>
			<PlaylistSetsTable />
		</Stack>
	</>
}
