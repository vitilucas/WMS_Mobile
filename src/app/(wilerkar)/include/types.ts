export type Data = {
	bar?: HPro.string
	des?: HPro.integer
	desbar?: HPro.string
	emp?: HPro.integer
	mat?: HPro.integer
	matbar?: HPro.string
	matpis?: 'Digitação' | 'Individual' | ''
	qtd?: HPro.float
}

export interface CalcFields extends Data {
	_qtd: HPro.string
}
