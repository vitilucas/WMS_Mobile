import { isNothing, post } from '@hproinformatica/hpro-functions'
import type { CalcFields, Data } from './types'

export async function onProcess({
	tok,
	emp,
	dep,
}: {
	tok: string
	emp: number
	dep: number
}): Promise<CalcFields[]> {
	const data = await post<Data[]>('$request_list', { tok, emp, dep })
	if (isNothing(data)) return []
	return data?.content?.map(onCalcFields) ?? []
}

export function onCalcFields(item: Data): CalcFields {
	const _item = Object.assign({}, item) as CalcFields

	// 12345678 => 12/345678
	_item._num = _item.num?.replace(/(\w{2})(\d{6})/, '$1/$2') ?? ''

	return _item
}
