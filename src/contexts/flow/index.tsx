/* Dependencies */
import { FlowSchema, schemas } from '@/constants/flow'
import { error } from '@hproinformatica/hpro-components'
import { get as fetchget, isNull, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import * as SecureStore from 'expo-secure-store'
import { createContext, useContext, useState } from 'react'
import type { ContextProps, Data, Flow, ProviderProps } from './types'

/* Environments */
const STORAGE_KEY = 'FLOW_SECURE_DATA'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
  /* States */
  const [data, setData] = useState<Data>(null)

  /* Functions */
  function getDefaultConfig(): Flow {
    return {
      schema: FlowSchema.Ph2,
    }
  }

  function isFlow(value: Data = data): value is Flow {
    return check(value)
  }

  function check(value: Data = data): boolean {
    if (isNullOrUndefined(value)) return false

    if (!Boolean(value.schema)) return false

    return true
  }

  function get<T extends keyof Flow>(key: T, defaultValue?: Flow[T]): Flow[T] {
    const value = data ?? getDefaultConfig()
    if (isNull(value))
      throw 'As configurações do fluxo de trabalho não foram carregadas corretamente.'

    return value[key] ?? defaultValue
  }

  async function load(): Promise<Flow> {
    const value = getDefaultConfig()
    try {
      const response = await fetchget<Flow>('$flow_get', {})

      if (!response.success)
        throw response.message

      if (isNull(response.content))
        throw 'O conteúdo da resposta é inválido.'

      if (!schemas.includes(response.content.schema))
        throw 'O fluxo de trabalho não está disponível.'

      value.schema = response.content.schema

    } catch (err) {
      error({
        title: 'Erro ao carregar as configurações do fluxo de trabalho',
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
        title: 'Erro ao remover as configurações do fluxo de trabalho',
        error: err,
      })
    } finally {
      setData(null)
    }
  }

  async function save(value: Flow): Promise<void> {
    try {
      const content = JSON.stringify(value)
      if (content.length > 2048)
        throw 'O conteúdo é muito grande para ser salvo.'

      await SecureStore.setItemAsync(STORAGE_KEY, content)

      setData(value)
    } catch (err) {
      error({
        title: 'Erro ao salvar as configurações do fluxo de trabalho',
        error: err,
      })
    }
  }

  return (
    <Context.Provider
      value={{
        data,
        check,
        get,
        isFlow,
        load,
        remove,
        save,
      }}
    >
      {children}
    </Context.Provider>
  )
}

/* useContexts */
export function useFlow() {
  return useContext(Context)
}
