import { HMAT } from '@/@types'
import { alert } from '@hproinformatica/hpro-components'
import { isNothing, post } from '@hproinformatica/hpro-functions'

export async function onRequestMat(user: HPro.User): Promise<HMAT[]> {
	const response = await post<{
		hmat: HMAT[]
	}>('$view_mat', {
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
			title: 'Nenhum material encontrado',
			message: 'Não foi possível encontrar nenhum material.',
		})
		return []
	}

	return response.content.hmat
}

export async function onValidMat(
	user: HPro.User,
	value: string,
): Promise<void | HMAT> {
	value = value.trim()
	if (!value) return

	const val = value
	const response = await post<HMAT>('$view_mat', {
		tok: user.tok,
		emp: user.emp,
		val,
	})

	if (!response.success)
		return alert({
			title: 'Erro ao buscar os materiais',
			message: response.message,
		})

	if (isNothing(response.content))
		return alert({
			title: 'Material não encontrado',
			message: 'Não foi possível encontrar o material com o código informado.',
		})

	return response.content
}
