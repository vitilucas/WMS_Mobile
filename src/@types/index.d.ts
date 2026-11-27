import { FlowSchema } from '@/constants/flow'

export = HPro
export as namespace HPro

declare namespace HPro {
  type InputSelection =
    | {
      start: number
      end: number
    }
    | undefined

  interface DateObject {
    year?: string
    month?: string
    day?: string
  }

  interface TimeObject {
    hour?: string
    minute?: string
    second?: string
    millisecond?: string
  }

  type DateTimeObject = DateObject & TimeObject

  // Types
  type bool = boolean
  type color = string
  type date = `${string}-${string}-${string}` | `${string}/${string}/${string}`
  type datetime =
    | date
    | time
    | `${date} ${time}`
    | `${date}T${time}Z`
    | `${date}T${time}`
    | `${date}, ${time}`
  type float = number
  type integer = number
  type memo = string
  type string = string
  type time =
    | `${string}:${string}`
    | `${string}:${string}:${string}`
    | `${string}:${string}:${string}.${string}`

  type Interaction = 'create' | 'delete' | 'finalize' | 'update'

  // Informations

  interface Flow {
    schema: FlowSchema
  }

  interface Profile {
    dep: HPro.integer
    depdes: HPro.string
  }

  interface Server {
    address: HPro.string
    port: HPro.string
  }

  interface Sync {
    date: HPro.string
    time: HPro.string
  }

  interface User {
    usr: HPro.integer
    usrdes: HPro.string
    emp: HPro.integer
    empdes: HPro.string
    tok: HPro.string
  }

  interface Notification {
    device: string
    expo: string
  }

  interface HDEP {
    emp: HPro.integer
    cod: HPro.integer
    des: HPro.string
  }

  interface HMAT {
    cod: HPro.integer
    des: HPro.string
  }
}
