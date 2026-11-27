import { error } from '@hproinformatica/hpro-components'
import { Audio } from 'expo-av'
import { createContext, useContext } from 'react'
import type { ContextProps, Data, ProviderProps } from './types'

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
  /* Functions */
  async function play(data: Data): Promise<boolean> {
    const sound = new Audio.Sound()
    try {
      await sound.loadAsync(data)
      await sound.setPositionAsync(0)
      await sound.playAsync()
      return true
    } catch (err) {
      error({
        title: 'Erro ao reproduzir o som',
        error: err,
      })
      return false
    }
  }

  async function fail(): Promise<boolean> {
    return await play(require('@/assets/sounds/beep_fail.mp3'))
  }

  async function success(): Promise<boolean> {
    return await play(require('@/assets/sounds/beep_success.mp3'))
  }

  return (
    <Context.Provider value={{ fail, play, success }}>
      {children}
    </Context.Provider>
  )
}

/* useContexts */
export function useSound() {
  return useContext(Context)
}
