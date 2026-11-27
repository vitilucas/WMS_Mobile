export type Data = Server | null
export type Server = HPro.Server

export interface ContextProps {
  check: (value: Data) => boolean
  data: Data
  get: <T extends keyof Server>(key: T) => string
  load: () => Promise<Data>
  remove: () => Promise<void>
  save: (value: Server) => Promise<void>
}

export interface ProviderProps {
  children: React.ReactNode
}
