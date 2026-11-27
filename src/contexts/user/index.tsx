import { error } from '@hproinformatica/hpro-components'
import { isNull, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import * as SecureStore from 'expo-secure-store'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, ProviderProps, User } from './types'

/* Environments */
const STORAGE_KEY = 'USER_SECURE_DATA'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
	/* States */
	const [data, setData] = useState<Data>(null)

	/* Functions */
	function check(value: Data = data): boolean {
		if (isNullOrUndefined(value)) return false

		if (!Boolean(value.emp)) return false
		else if (!Boolean(value.usr)) return false
		else if (!Boolean(value.tok)) return false

		return true
	}

	function get(key: keyof User): string {
		if (isNull(data)) throw 'O usuário não foi carregado corretamente.'

		return String(data[key])
	}

	function getDefaultConfig(): User {
		return {
			emp: 0,
			empdes: '',
			usr: 0,
			usrdes: '',
			tok: '',
		}
	}

	async function load(): Promise<Data> {
		const value = getDefaultConfig()
		try {
			const stored = (await SecureStore.getItemAsync(STORAGE_KEY)) ?? ''
			if (stored) {
				const parsed = JSON.parse(stored) as Data
				if (!isNull(parsed)) {
					value.usr = parsed.usr
					value.usrdes = parsed.usrdes
					value.emp = parsed.emp
					value.empdes = parsed.empdes
					value.tok = parsed.tok
				}
			}
		} catch (err) {
			error({
				title: 'Erro ao carregar o usuário',
				error: err,
			})
		} finally {
			setData(value)
			return value
		}
	}

	async function remove() {
		try {
			await SecureStore.deleteItemAsync(STORAGE_KEY)
		} catch (err) {
			error({
				title: 'Erro ao remover o usuário',
				error: err,
			})
		} finally {
			setData(null)
		}
	}

	async function save(value: User) {
		try {
			const content = JSON.stringify(value)
			if (content.length > 2048)
				throw 'O conteúdo é muito grande para ser salvo.'

			await SecureStore.setItemAsync(STORAGE_KEY, content)

			setData(value)
		} catch (err) {
			error({
				title: 'Erro ao salvar o usuário',
				error: err,
			})
		}
	}

	return (
		<Context.Provider value={{ check, data, get, load, remove, save }}>
			{children}
		</Context.Provider>
	)
}

/* useContexts */
export function useUser() {
	return useContext(Context)
}
