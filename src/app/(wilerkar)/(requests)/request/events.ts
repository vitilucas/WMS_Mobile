import { isNothing, post } from '@hproinformatica/hpro-functions'
import type { CalcFields, Data } from './types'

export async function onProcess({
	tok,
	emp,
	dep,
	num,
}: {
	tok: string
	emp: number
	dep: number
	num: string
}): Promise<CalcFields[]> {
	const data = await post<Data[]>('$request_listpositions', {
		tok,
		emp,
		dep,
		num,
	})
	if (isNothing(data)) return []
	return data?.content?.map(onCalcFields) ?? []
}

export function onCalcFields(item: Data): CalcFields {
	const _item = Object.assign({}, item) as CalcFields

	_item._sal = Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.sal)
	_item._sep = Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.sep)
	_item._loa = [_item.loasig, _item.loades].join(' - ')

	return _item
}
