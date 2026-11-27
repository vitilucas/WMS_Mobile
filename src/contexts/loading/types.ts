export type Data = boolean

export interface ContextProps {
	value: Data
	setValue: React.Dispatch<React.SetStateAction<Data>>
}

export interface ProviderProps {
	children: React.ReactNode
}
