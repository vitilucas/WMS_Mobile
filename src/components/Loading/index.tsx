import { useTheme } from '@hproinformatica/hpro-components'
import { ActivityIndicator } from '../ActivityIndicator'
import { Overlay } from '../Overlay'
import { LoadingProps } from './types'

export function Loading(props: LoadingProps) {

	/* Contexts */
	const theme = useTheme()

	if (!props.isLoading)
		return null

	return (
		<Overlay>
			<ActivityIndicator
				color={theme.value.primaryText}
				size={'large'} />
		</Overlay>
	)
}
