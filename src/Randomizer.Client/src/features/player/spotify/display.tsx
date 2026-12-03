// import type { EmbedController } from "spotify.d"

// function onStateChange(event: StateChangeEvent, onEnded: () => void) {
// 	const { data } = event

// 	if (data.position >= data.duration && data.position && data.duration) {
// 		onEnded()
// 	}
// }

// interface SpotifyPlayerProps {
// 	uri: string,
// 	onEnded?: () => void
// 	onReady?: (emb: EmbedController) => void
// }
// export function SpotifyPlayer({ uri, onEnded = () => { }, onReady = () => { } }: SpotifyPlayerProps) {
// 	const ref = useRef<HTMLDivElement>(null)
// 	const [isReady, setIsReady] = useState(false)
// 	const embedController = useRef<EmbedController | null>(null)

// 	useEffect(() => {
// 		if (!window?.SpotifyIframeApi) {
// 			window.onSpotifyIframeApiReady = (api) => {
// 				window.SpotifyIframeApi = api
// 				setIsReady(true)
// 			}
// 		}
// 		else {
// 			setIsReady(true)
// 		}
// 	}, [])

// 	useEffect(() => {
// 		if (!isReady || !window?.SpotifyIframeApi || !ref.current)
// 			return

// 		if(embedController.current){
// 			embedController.current.loadUri(`spotify:track:${uri}`)
// 			return
// 		}

// 		window.SpotifyIframeApi.createController(
// 			ref.current,
// 			{},
// 			(emb) => {
// 				embedController.current = emb
// 				emb.loadUri(`spotify:track:${uri}`)
// 				emb.addListener("ready", async () => {
// 					await new Promise(r => setTimeout(r, 1000));
// 					onReady(emb)
// 				})
// 				emb.addListener("playback_update", (e) => onStateChange(e, onEnded))
// 			}
// 		)
// 	}, [isReady, onEnded, onReady, uri])



// 	return (
// 		<>
// 			<script src="https://open.spotify.com/embed-podcast/iframe-api/v1" async />
// 			<div style={{ width: '100%', height: '100%' }}>
// 				<div>
// 					<div ref={ref} />
// 				</div>
// 			</div>
// 		</>
// 	)
// }