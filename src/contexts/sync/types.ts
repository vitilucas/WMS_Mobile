export type Data = Sync | null
export type Sync = HPro.Sync

export interface ContextProps {
	data: Data
	get: <T extends keyof Sync>(key: T) => string
	load: () => Promise<Data>
	remove: () => Promise<void>
	save: (value: Sync) => Promise<void>
}

export interface ProviderProps {
	children: React.ReactNode
}
