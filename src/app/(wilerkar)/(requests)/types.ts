export interface Data {
	num: HPro.string
	sol: HPro.integer
	qtd: HPro.float
	solnom: HPro.string
	sep: HPro.integer
	sepnom: HPro.string
	sit: HPro.string
	mat: HPro.integer
	matdes: HPro.string
}

export interface CalcFields extends Data {
	_num: HPro.string
}

export interface Separator {
	sep: HPro.string
	sen: HPro.string
}
