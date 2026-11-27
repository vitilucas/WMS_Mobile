export interface Data {
	emp?: HPro.integer
	mat?: HPro.integer
	matbar?: HPro.string
	matpis?: 'Digitação' | 'Individual' | ''
	ori?: HPro.integer
	oribar?: HPro.string
	qtd?: HPro.float
	// rol?: HPro.integer
	rolbar?: HPro.string
}

export interface CalcFields extends Data {
	_qtd: HPro.string
	_rolbar: HPro.string
}

export interface DataLii {
	bar?: HPro.string
	emp?: HPro.integer
	mat?: HPro.integer
	matdes?: HPro.string
	num?: HPro.string
	ori?: HPro.integer
	qtd?: HPro.float
	seq?: HPro.integer
}

export interface DataLis {
	emp?: HPro.integer
	cad?: HPro.date
	hor?: HPro.time
	num?: HPro.string
}

export interface CalcFieldsLii extends DataLii {
	_selected?: HPro.bool
	_mat?: HPro.string
	_ori?: HPro.string
	_qtd?: HPro.string
	_seq?: HPro.string
}

export interface CalcFieldsLis extends DataLis {
	_num: HPro.string
}
