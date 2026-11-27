/* Dependencies */
import { alert } from '@hproinformatica/hpro-components'
import { Params, post } from '@hproinformatica/hpro-functions'

/* Project */
import type { CalcFields, Data } from './types'

export function onCalcFields(item: Data): CalcFields {
  const _item = Object.assign({}, item) as CalcFields

  _item.desbar = _item.desbar?.trim() ?? ''
  _item.acobar = _item.acobar?.trim() ?? ''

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
  const response = await post('$wms_rol_transfer_packing', params)

  if (!response.success) {
    await alert({
      title: 'Erro ao incluir a movimentação',
      message: response.message,
    })
    return false
  }

  await alert({
    title: 'Movimentação incluída com sucesso',
    message: 'A movimentação foi incluída com sucesso.',
  })
  return true
}
