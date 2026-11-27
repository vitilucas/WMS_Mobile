export interface Data {
	emp: HPro.integer
	dep: HPro.integer
	num: HPro.string
	cad: HPro.date
	qtd: HPro.integer
}

export interface CalcFields extends Data {
	_num: HPro.string
}
