import { HDEP } from '@/@types'
import { alert } from '@hproinformatica/hpro-components'
import { isNothing, post } from '@hproinformatica/hpro-functions'

export async function onRequestDep(user: HPro.User): Promise<HDEP[]> {
	const response = await post<{
		hdep: HDEP[]
	}>('$view_dep', {
		tok: user.tok,
		emp: user.emp,
	})

	if (!response.success) {
		alert({
			title: 'Erro ao buscar os materiais',
			message: response.message,
		})
		return []
	}

	if (isNothing(response.content)) {
		alert({
			title: 'Nenhum depósito encontrado',
			message: 'Não foi possível encontrar nenhum depósito.',
		})
		return []
	}

	return response.content.hdep.sort((a, b) => a.des.localeCompare(b.des))
}

export async function onValidDep(
	user: HPro.User,
	value: string,
): Promise<void | HDEP> {
	value = value.trim()
	if (!value) return

	const cod = Number(value.split('-')[0].trim())
	if (isNaN(cod)) return

	const response = await post<HDEP>('$view_dep', {
		tok: user.tok,
		emp: user.emp,
		cod,
	})

	if (!response.success)
		return alert({
			title: 'Erro ao buscar os depósitos',
			message: response.message,
		})

	if (isNothing(response.content))
		return alert({
			title: 'Depósito não encontrado',
			message: 'Não foi possível encontrar o depósito com o código informado.',
		})

	return response.content
}
