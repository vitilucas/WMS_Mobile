export interface Response {
	eti: HPro.string
	dep: HPro.integer
	depdes: HPro.string
	mat: HPro.integer
	matdes: HPro.string
	matpis: 'Digitação' | 'Individual' | ''
	qtd: HPro.float
}
