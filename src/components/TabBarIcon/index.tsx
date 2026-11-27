import { isArray } from '@hproinformatica/hpro-functions'
import { Icon } from '../Icon'
import { TabsBarIconProps } from './types'

export function TabsBarIcon(props: TabsBarIconProps) {
	const { focused, icon, ...rest } = props

	const name = !isArray(icon) ? icon : focused ? icon[0] : icon[1]

	return (
		<Icon
			{...rest}
			name={name}
		/>
	)
}

