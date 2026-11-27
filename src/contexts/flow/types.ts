export type Data = Flow | null
export type Flow = HPro.Flow

export interface ContextProps {
  data: Data
  check: (value: Data) => boolean
  get: <T extends keyof Flow>(key: T, defaultValue?: Flow[T]) => Flow[T]
  isFlow: (value: Data) => value is Flow
  load: () => Promise<Data>
  remove: () => Promise<void>
  save: (value: Flow) => Promise<void>
}

export interface ProviderProps {
  children: React.ReactNode
}
