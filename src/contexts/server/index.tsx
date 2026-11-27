import { error } from '@hproinformatica/hpro-components'
import { isNull, isNullOrUndefined, setUrl } from '@hproinformatica/hpro-functions'
import * as SecureStore from 'expo-secure-store'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, ProviderProps, Server } from './types'

/* Environments */
const STORAGE_KEY = 'SERVER_SECURE_DATA'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
  /* States */
  const [data, setData] = useState<Data>(null)

  /* Functions */
  function getDefaultConfig(): Server {
    if (__DEV__)
      return {
        address: 'http://192.168.0.28',
        port: '85',
      }

    return {
      address: '',
      port: '',
    }
  }

  function check(value: Data = data): boolean {
    if (isNullOrUndefined(value)) return false

    if (!Boolean(value.address)) return false
    else if (!Boolean(value.port)) return false

    return true
  }

  function get(key: keyof Server): string {
    if (isNull(data))
      throw 'As configurações não foram carregadas corretamente.'

    return String(data[key])
  }

  async function load(): Promise<Server> {
    const value = getDefaultConfig()
    try {
      const stored = (await SecureStore.getItemAsync(STORAGE_KEY)) ?? ''
      if (stored) {
        const parsed = JSON.parse(stored) as Data
        if (!isNull(parsed)) {
          value.address = parsed.address
          value.port = parsed.port
        }
      }

      // Prepare the address
      value.address = value.address.replace(/\/$/, '') // Remove "/" of the end

      // Prepare the port
      value.port = value.port.replace(/\D/g, '') // Remove all non-numeric characters

      if (!value.port)
        if (value.address.startsWith('https://')) value.port = '443'
        else if (value.address.startsWith('http://')) value.port = '80'
    } catch (err) {
      error({
        title: 'Erro ao carregar as configuração',
        error: err,
      })
    } finally {
      setData(value)
      if (check(value)) setUrl(new URL(`${value.address}:${value.port}`))
      return value
    }
  }

  async function remove(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEY)
    } catch (err) {
      error({
        title: 'Erro ao remover as configurações',
        error: err,
      })
    } finally {
      setData(null)
    }
  }

  async function save(value: Server): Promise<void> {
    try {
      const content = JSON.stringify(value)
      if (content.length > 2048)
        throw 'O conteúdo é muito grande para ser salvo.'

      await SecureStore.setItemAsync(STORAGE_KEY, content)

      setData(value)
      setUrl(new URL(`${value.address}:${value.port}`))
    } catch (err) {
      error({
        title: 'Erro ao salvar as configurações',
        error: err,
      })
    }
  }

  return (
    <Context.Provider value={{ data, check, get, load, remove, save }}>
      {children}
    </Context.Provider>
  )
}

/* useContexts */
export function useServer() {
  return useContext(Context)
}
