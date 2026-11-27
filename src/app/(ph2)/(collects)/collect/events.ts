import { alert, confirm } from '@hproinformatica/hpro-components'
import {
  Params,
  isFalsy,
  isUndefined,
  post,
} from '@hproinformatica/hpro-functions'
import type { CalcFields, CalcFieldsLii, Data, DataLii } from './types'

export async function onCreate(params: Params): Promise<boolean> {
  const response = await post<DataLii>('$wms_lii_create', {
    ...params,
    operation: 'Coletor'
  })

  if (!response.success) {
    await alert({
      title: 'Erro ao incluir o item',
      message: response.message,
    })
    return false
  }

  /*
  await alert({
    title: 'Item incluído com sucesso',
    message: 'O item foi incluído com sucesso.',
  })
  */
  return true
}

export async function onDelete(params: Params): Promise<boolean> {
  if (
    !(await confirm({
      title: 'Confirmação',
      message: `Deseja realmente excluir os itens selecionados?`,
      negativeText: 'Cancelar',
      positiveText: 'Excluir',
    }))
  )
    return false

  const response = await post('$wms_lii_delete', {
    ...params,
    operation: 'Coletor'
  })

  if (!response.success) {
    await alert({
      title: 'Erro ao excluir os itens selecionados',
      message: response.message,
    })
    return false
  }

  await alert({
    title: 'Itens excluídos com sucesso',
    message: 'Os itens selecionados foram excluídos com sucesso.',
  })

  return true
}

export function onCalcFields(item: Data): CalcFields {
  const _item = Object.assign({}, item) as CalcFields

  // 1234.567 => 1.234,567
  if (isUndefined(_item.qtd)) _item._qtd = ''
  else
    _item._qtd = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 3,
    }).format(_item.qtd)

  // ###.##/######.###.####
  _item.rolbar = _item.rolbar?.trim() ?? ''
  _item._rolbar = _item.rolbar.replace(/(\d{3})(\d{2})(\d{6})(\d{3})(\d{4})/, '$1.$2/$3.$4.$5')

  _item.matbar = _item.matbar?.trim() ?? ''
  _item.oribar = _item.oribar?.trim() ?? ''

  return _item
}

export function onCalcFieldsLii(item: DataLii): CalcFieldsLii {
  const _item = Object.assign({}, item) as CalcFieldsLii

  // 1234.567 => 1.234,567
  if (isUndefined(_item.qtd)) _item._qtd = ''
  else
    _item._qtd = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 3,
    }).format(_item.qtd)

  if (isFalsy(_item.mat)) _item._mat = ''
  else
    _item._mat = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(_item.mat ?? 0)

  _item._mat = [_item._mat, _item.matdes].filter(Boolean).join(' - ')

  if (isFalsy(_item.ori)) _item._ori = ''
  else
    _item._ori = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(_item.ori ?? 0)

  if (isFalsy(_item.seq)) _item._seq = ''
  else
    _item._seq = new Intl.NumberFormat('pt-BR', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(_item.seq ?? 0)

  return _item
}

export async function onGoBack(): Promise<boolean> {
  // return await confirm({
  // 	title: 'Confirmação',
  // 	message: `Deseja realmente sair do coletor?\nOs dados não salvos serão perdidos.`,
  // 	negativeText: 'Cancelar',
  // 	positiveText: 'Sair',
  // })
  return true
}

export async function onProcess(
  params: Params,
): Promise<CalcFieldsLii[] | null> {
  const response = await post<{
    hlii: DataLii[]
  }>('$wms_lii_list', {
    ...params,
    operation: 'Coletor'
  })

  if (!response.success) {
    await alert({
      title: 'Erro ao listar os itens da lista coleta',
      message: response.message,
    })
    return null
  }

  return (response.content?.hlii ?? []).map(onCalcFieldsLii)
}

export async function onUpdate(params: Params): Promise<boolean> {
  const response = await post<DataLii>('$wms_lii_update', {
    ...params,
    operation: 'Coletor'
  })

  if (!response.success) {
    await alert({
      title: 'Erro ao alterar o item',
      message: response.message,
    })
    return false
  }

  /*
  await alert({
    title: 'Item alterado com sucesso',
    message: 'O item foi alterado com sucesso.',
  })
  */
  return true
}
