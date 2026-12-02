import { Loader } from '@mantine/core'
import { useEffect, useRef, useState } from 'react'

interface YoutubePlayerProps {
	uri: string,
	onEnded?: () => Promise<void>
	onReady?: (player: YT.Player, onEnded: () => Promise<void>) => Promise<void>
}
type YoutubePlayerProps2 = Required<YoutubePlayerProps>;


let youtubeApiPromise: Promise<void> | undefined

function loadYoutubeApi(): Promise<void> {
	if (window.YT?.Player) return Promise.resolve()
	if (youtubeApiPromise) return youtubeApiPromise

	youtubeApiPromise = new Promise((resolve) => {
		window.onYouTubeIframeAPIReady = () => resolve()

		if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
			const script = document.createElement('script')
			script.src = 'https://www.youtube.com/iframe_api'
			document.head.appendChild(script)
		}
	})

	return youtubeApiPromise
}

export function YoutubePlayer({ uri, onEnded = async () => { }, onReady = async () => { } }: YoutubePlayerProps) {
	const [isReady, setIsReady] = useState(false)

	useEffect(() => {
		loadYoutubeApi().then(() => {
			setIsReady(true)
		})
	}, [])

	if (!isReady || !window?.YT?.Player) {
		return <Loader />
	}


	return <Inner uri={uri} onReady ={onReady} onEnded={onEnded} />
}

function Inner({ uri, onReady, onEnded }: YoutubePlayerProps2) {
	const ref = useRef<HTMLDivElement>(null)
	const player = useRef<YT.Player | null>(null)


	useEffect(() => {
		if (!ref.current)
			return

		player.current = new window.YT.Player(ref.current, {
			width: '100%',
			height: '100%',
			videoId: uri,
			host: 'https://www.youtube-nocookie.com',
			events: {
				onReady: async (ev) => {
					await onReady(ev.target, onEnded)
				},
				onStateChange: async (ev) => {
					if (ev.data === YT.PlayerState.ENDED) {
						await onEnded()
					}
				}
			}
		})

		return () => { player.current?.destroy() }
	}, [onEnded, onReady, uri])

	return (
		<>
			<div style={{ width: '100%', height: '100%' }}>
				<div ref={ref} />
			</div>
		</>
	)
}
