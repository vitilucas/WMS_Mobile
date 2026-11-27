import { isUndefined } from '@hproinformatica/hpro-functions'
import type { CalcFields, Data } from './types'

export function onCalcFields(item: Data): CalcFields {
  const _item = Object.assign({}, item) as CalcFields

  // 1234.567 => 1.234,567
  if (isUndefined(_item.qtd)) _item._qtd = ''
  else
    _item._qtd = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 3,
    }).format(_item.qtd)

  _item.matbar = _item.matbar?.trim() ?? ''

  return _item
}
