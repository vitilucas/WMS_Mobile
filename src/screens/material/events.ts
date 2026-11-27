/* Project */
import { alert } from '@hproinformatica/hpro-components'
import { Params, post } from '@hproinformatica/hpro-functions'
import type { CalcFields, CalcFilters, Data, Filters } from './types'

export function onCalcFields(item: Data): CalcFields {
	const _item = Object.assign({}, item) as CalcFields

	_item.can = _item.can ?? 0
	_item.con = _item.con ?? 0
	_item.qtd = _item.qtd ?? 0
	_item.sal = _item.sal ?? 0

	_item._can = new Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.can)

	_item._con = new Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.con)

	_item._qtd = new Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.qtd)

	_item._sal = new Intl.NumberFormat('pt-BR', {
		style: 'decimal',
		minimumFractionDigits: 2,
	}).format(_item.sal)

	_item._loa = [_item.loa, _item.loades].filter(Boolean).join(' - ')

	return _item
}

export function onCalcFilters(item: Filters): CalcFilters {
	const _item = Object.assign({}, item) as CalcFilters

	_item._mat = [_item.mat, _item.matdes].filter(Boolean).join(' - ')

	return _item
}

export async function onProcess(params: Params): Promise<CalcFields[] | null> {
	const response = await post<{ hrol: CalcFields[] }>(
		'$wms_rol_material',
		params,
	)

	if (!response.success) {
		await alert({
			title: 'Erro ao carregar os registros',
			message: response.message,
		})
		return null
	}

	return (response.content?.hrol ?? []).map(onCalcFields)
}
