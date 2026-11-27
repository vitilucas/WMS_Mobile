import HPro from "@/@types"

export interface Data {
  emp: HPro.integer
  num: HPro.integer
  ite: HPro.integer
  seq: HPro.integer
  can: HPro.float
  con: HPro.float
  mat: HPro.integer
  matdes: HPro.string
  qtd: HPro.float
  sal: HPro.float
  lotfis: HPro.string
  vol: HPro.integer
}

export interface CalcFields extends Data {
  _can: HPro.string
  _con: HPro.string
  _qtd: HPro.string
  _sal: HPro.string
  _mat: HPro.string
}

export interface Filters {
  loa?: HPro.integer
  loabar?: HPro.string
}

export interface CalcFilters extends Filters {
  _loa: string
}

export enum Filter {
  LOA = 'loa'
}
