/* Dependencies */
import { alert, confirm } from '@hproinformatica/hpro-components'
import { Params, isUndefined, post } from '@hproinformatica/hpro-functions'

/* Project */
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

  _item.desbar = _item.desbar?.trim() ?? ''
  _item.acobar = _item.acobar?.trim() ?? ''
  _item.matbar = _item.matbar?.trim() ?? ''

  return _item
}

export async function onGoBack(): Promise<boolean> {
  // return await confirm({
  // 	title: 'Sair da inclusão',
  // 	message: `Deseja realmente sair da inclusão?\nOs dados não salvos serão perdidos.`,
  // 	negativeText: 'Cancelar',
  // 	positiveText: 'Sair',
  // })
  return true
}

export async function onSubmit(params: Params): Promise<boolean> {
  const response = await post('$wms_rol_create', {
    ...params,
    msg: params.msg ?? true
  })

  if (!response.success) {
    if (response.message.startsWith('||CONFIRM||')) {
      const message = response.message.replace('||CONFIRM||', '')
      const confirmation = await confirm({
        title: 'Confirmação',
        message
      })

      if (!confirmation) {
        return false
      }

      return onSubmit({
        ...params,
        msg: false
      })
    }

    await alert({
      title: 'Erro ao incluir a movimentação',
      message: response.message,
    })
    return false
  }

  /*
  await alert({
    title: 'Movimentação incluída com sucesso',
    message: 'A movimentação foi incluída com sucesso.',
  })
  */
  return true
}
