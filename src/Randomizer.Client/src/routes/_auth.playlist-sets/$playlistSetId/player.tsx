import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_auth/playlist-sets/$playlistSetId/player',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/playlist-sets/$playlistSetId/player"!</div>
}
