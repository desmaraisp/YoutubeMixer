import { z } from "zod";
import { MusicProvider } from "../../gen/model";

export const RemotePlaylistSchema = z.object({
	remotePlaylistId: z.string().min(1),
	playlistType: z.enum(MusicProvider)
})
export type RemotePlaylistModel = z.infer<typeof RemotePlaylistSchema>
