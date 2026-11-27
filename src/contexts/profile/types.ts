export type Data = Profile | null
export type Profile = HPro.Profile

export interface ContextProps {
	check: (value: Data) => boolean
	data: Data
	get: <T extends keyof Profile>(key: T) => string
	load: () => Promise<Data>
	remove: () => Promise<void>
	save: (value: Profile) => Promise<void>
}

export interface ProviderProps {
	children: React.ReactNode
}
