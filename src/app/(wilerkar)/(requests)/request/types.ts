export interface Data {
  emp: HPro.string
  dep: HPro.string
  loa: HPro.integer
  loades: HPro.string
  loasig: HPro.string
  sal: HPro.float
  sep: HPro.float
}

export interface CalcFields extends Data {
  _sal: HPro.string
  _sep: HPro.string
  _loa: HPro.string
}

export interface RequestData {
  _num: HPro.string
  mat: HPro.integer
  matdes: HPro.string
  qtd: HPro.float
  sep: HPro.integer
  sepnom: HPro.string
  sol: HPro.integer
  solnom: HPro.string
  sit: HPro.string
}
