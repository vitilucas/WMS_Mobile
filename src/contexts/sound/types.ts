/* Dependencies */
import { AVPlaybackSource } from 'expo-av'

export type Data = AVPlaybackSource

export interface ContextProps {
	fail: () => Promise<boolean>
	play: (source: Data) => Promise<boolean>
	success: () => Promise<boolean>
}

export interface ProviderProps {
	children: React.ReactNode
}
