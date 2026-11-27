import { error } from '@hproinformatica/hpro-components'
import { isNull } from '@hproinformatica/hpro-functions'
import * as SecureStore from 'expo-secure-store'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, ProviderProps, Sync } from './types'

/* Environments */
const STORAGE_KEY = 'SYNC_SECURE_DATA'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
	/* States */
	const [data, setData] = useState<Data>(null)

	/* Functions */
	function getDefaultConfig(): Sync {
		return {
			date: '',
			time: '',
		}
	}

	function get(key: keyof Sync): string {
		if (isNull(data))
			throw 'Os dados de sincronização não foram carregados corretamente.'

		return String(data[key])
	}

	async function load(): Promise<Sync> {
		const value = getDefaultConfig()
		try {
			const stored = (await SecureStore.getItemAsync(STORAGE_KEY)) ?? ''
			if (stored) {
				const parsed = JSON.parse(stored) as Data
				if (parsed)
					if (!isNull(parsed)) {
						value.date = parsed.date
						value.time = parsed.time
					}
			}
		} catch (err) {
			error({
				title: 'Erro ao carregar os dados de sincronização',
				error: err,
			})
		} finally {
			setData(value)
			return value
		}
	}

	async function remove(): Promise<void> {
		try {
			await SecureStore.deleteItemAsync(STORAGE_KEY)
		} catch (err) {
			error({
				title: 'Erro ao remover os dados de sincronização',
				error: err,
			})
		} finally {
			setData(null)
		}
	}

	async function save(value: Data): Promise<void> {
		try {
			const content = JSON.stringify(value)
			if (content.length > 2048)
				throw 'O conteúdo é muito grande para ser salvo.'

			await SecureStore.setItemAsync(STORAGE_KEY, content)

			setData(value)
		} catch (err) {
			error({
				title: 'Erro ao salvar os dados de sincronização',
				error: err,
			})
		}
	}

	return (
		<Context.Provider value={{ data, get, load, remove, save }}>
			{children}
		</Context.Provider>
	)
}

/* useContexts */
export function useSync() {
	return useContext(Context)
}
