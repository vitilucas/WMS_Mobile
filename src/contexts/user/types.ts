export type Data = User | null
export type User = HPro.User

export interface ContextProps {
	check: (value: Data) => boolean
	data: Data
	get: <T extends keyof User>(key: T) => string
	load: () => Promise<Data>
	remove: () => Promise<void>
	save: (value: User) => Promise<void>
}

export interface ProviderProps {
	children: React.ReactNode
}
