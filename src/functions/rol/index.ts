/* Dependencies */
import { alert } from '@hproinformatica/hpro-components'
import type { Params } from '@hproinformatica/hpro-functions'
import { post } from '@hproinformatica/hpro-functions'

/* Project */
import type { Response } from './types'

export async function onScanRol(params: Params): Promise<Response | null> {
	if (params.bar === '') return null

	const response = await post<Response>('$tag_rol', params)

	if (!response.success) {
		await alert({
			title: 'Atenção',
			message: response.message,
		})
		return null
	}

	return response.content
}
