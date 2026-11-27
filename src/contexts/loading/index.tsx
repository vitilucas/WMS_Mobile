import { Loading } from '@/components'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, ProviderProps } from './types'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
	/* States */
	const [value, setValue] = useState<Data>(false)

	return (
		<Context.Provider value={{ value, setValue }}>
			{children}
			<Loading isLoading={value} />
		</Context.Provider>
	)
}

/* useContexts */
export function useLoading() {
	return useContext(Context)
}
