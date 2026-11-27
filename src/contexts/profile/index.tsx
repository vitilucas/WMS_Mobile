import { error } from '@hproinformatica/hpro-components'
import { isNull, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import * as SecureStore from 'expo-secure-store'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, Profile, ProviderProps } from './types'

/* Environments */
const STORAGE_KEY = 'PROFILE_SECURE_DATA'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
	/* States */
	const [data, setData] = useState<Data>(null)

	/* Functions */
	function getDefaultConfig(): Profile {
		if (__DEV__)
			return {
				dep: 1,
				depdes: 'Desenvolvimento',
			}

		return {
			dep: 0,
			depdes: '',
		}
	}

	function check(value: Data = data): boolean {
		if (isNullOrUndefined(value)) return false

		if (!Boolean(value.dep)) return false
		else if (!Boolean(value.depdes)) return false

		return true
	}

	function get(key: keyof Profile): string {
		if (isNull(data))
			throw 'As configurações de perfil não foram carregadas corretamente.'

		return String(data[key])
	}

	async function load(): Promise<Profile> {
		const value = getDefaultConfig()
		try {
			const stored = (await SecureStore.getItemAsync(STORAGE_KEY)) ?? ''
			if (stored) {
				const parsed = JSON.parse(stored) as Data
				if (!isNull(parsed)) {
					value.dep = parsed.dep
					value.depdes = parsed.depdes
				}
			}
		} catch (err) {
			error({
				title: 'Erro ao carregar as configurações de perfil',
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
				title: 'Erro ao remover as configurações de perfil',
				error: err,
			})
		} finally {
			setData(null)
		}
	}

	async function save(value: Profile): Promise<void> {
		try {
			const content = JSON.stringify(value)
			if (content.length > 2048)
				throw 'O conteúdo é muito grande para ser salvo.'

			await SecureStore.setItemAsync(STORAGE_KEY, content)

			setData(value)
		} catch (err) {
			error({
				title: 'Erro ao salvar as configurações de perfil',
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
export function useProfile() {
	return useContext(Context)
}
