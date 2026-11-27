export interface Data {
  bar?: HPro.string
  mat?: HPro.integer
  matbar?: HPro.string
  matdes?: HPro.string
  matpis?: HPro.string
  qtd?: HPro.float
}

export interface CalcFields extends Data {
  _qtd: HPro.string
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
  _loa: HPro.string
}
