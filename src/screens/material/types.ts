export interface Data {
  emp: HPro.integer
  num: HPro.integer
  ite: HPro.integer
  seq: HPro.integer
  can: HPro.float
  con: HPro.float
  loa: HPro.integer
  loades: HPro.string
  qtd: HPro.float
  sal: HPro.float
  lotfis: HPro.string
}

export interface CalcFields extends Data {
  _can: HPro.string
  _con: HPro.string
  _qtd: HPro.string
  _sal: HPro.string
  _loa: HPro.string
}

export interface Filters {
  mat?: HPro.integer
  matdes?: HPro.string
}

export interface CalcFilters extends Filters {
  _mat: string
}

export enum Filter {
  MAT = 'mat'
}
