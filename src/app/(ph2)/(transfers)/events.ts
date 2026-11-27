import { alert } from '@hproinformatica/hpro-components'
import { Params, isNothing, post } from '@hproinformatica/hpro-functions'
import type { CalcFields, Data } from './types'

export function onCalcFields(item: Data): CalcFields {
  const _item = Object.assign({}, item) as CalcFields

  // 12345678 => 12/345678
  if (_item.num.length === 7) // Ph2 has 7 digits
    _item._num = _item.num.replace(/(\w{2})(\d{5})/, '$1/$2') ?? ''
  else if (_item.num.length === 8) // Edantex/Wilerkar has 8 digits
    _item._num = _item.num.replace(/(\w{2})(\d{6})/, '$1/$2') ?? ''

  return _item
}

export function onFilterData(data: CalcFields[], search: string): CalcFields[] {
  search = search.toLowerCase()
  return search
    ? data.filter((item) => {
      if (item.num?.toLowerCase().includes(search)) return true
    })
    : data
}

export async function onProcess(params: Params) {
  const response = await post<{
    hlis: Data[]
  }>('$wms_lis_list', {
    ...params,
    operation: 'Transferência',
  })

  if (!response.success) {
    await alert({
      title: 'Erro ao buscar as listas de transferência',
      message: response.message,
    })
    return []
  }

  if (isNothing(response.content?.hlis)) return []

  return response.content?.hlis.map(onCalcFields)
}

export async function onInclude(params: Params) {
  const response = await post<Data>('$wms_lis_create', {
    ...params,
    operation: 'Transferência',
  })

  if (!response.success)
    return await alert({
      title: 'Erro ao criar a lista de transferência',
      message: response.message,
    })

  if (isNothing(response.content)) return

  return onCalcFields(response.content)
}

export async function onDelete(params: Params) {
  const response = await post<{
    message: string
  }>('$wms_lis_delete', {
    ...params,
    operation: 'Transferência',
  })

  if (!response.success)
    return await alert({
      title: 'Erro ao excluir a lista de transferência',
      message: response.message,
    })

  if (!isNothing(response.content))
    return await alert({
      title: 'Atenção',
      message: response.content.message,
    })
}

export async function onFinalize(params: Params) {
  const response = await post<{
    message: string
  }>('$wms_lis_finalize', {
    ...params,
    operation: 'Transferência',
  })

  if (!response.success)
    return await alert({
      title: 'Erro ao finalizar a lista de transferência',
      message: response.message,
    })

  if (!isNothing(response.content))
    return await alert({
      title: 'Atenção',
      message: response.content.message,
    })
}
