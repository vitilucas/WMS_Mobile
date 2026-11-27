export type Data = Notification | null
export type Notification = HPro.Notification

export interface ContextProps {
	data: Data
	check: (value?: Data) => boolean
	get: <T extends keyof Notification>(key: T) => string
	load: () => Promise<Data>
}

export interface ProviderProps {
	children: React.ReactNode
}
