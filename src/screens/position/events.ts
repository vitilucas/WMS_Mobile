/* Project */
import { alert } from '@hproinformatica/hpro-components'
import { Params, post } from '@hproinformatica/hpro-functions'
import type { CalcFields, CalcFilters, Data, Filters } from './types'

export function onCalcFields(item: Data): CalcFields {
  const clone = Object.assign({}, item) as CalcFields

  clone.can = clone.can ?? 0
  clone.con = clone.con ?? 0
  clone.qtd = clone.qtd ?? 0
  clone.sal = clone.sal ?? 0

  clone._can = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  }).format(clone.can)

  clone._con = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  }).format(clone.con)

  clone._qtd = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  }).format(clone.qtd)

  clone._sal = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
  }).format(clone.sal)

  clone._mat = [clone.mat, clone.matdes].filter(Boolean).join(' - ')

  return clone
}

export function onCalcFilters(item: Filters): CalcFilters {
  const clone = Object.assign({}, item) as CalcFilters

  clone._loa = clone.loabar?.trim() ?? ''

  return clone
}

export async function onProcess(params: Params): Promise<CalcFields[] | null> {
  const response = await post<{ hrol: CalcFields[] }>(
    '$wms_rol_position',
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
