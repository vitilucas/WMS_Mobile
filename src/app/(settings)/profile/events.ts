/* Project */
import type { CalcFields, Data } from './types'

export function onCalcFields(item: Data): CalcFields {
	const _item = Object.assign({}, item) as CalcFields

	_item.dep ??= 0
	_item.depdes ??= ''

	_item._dep = [_item.dep, _item.depdes].filter(Boolean).join(' - ')

	return _item
}
