import { Pressable } from 'react-native'
import { Icon } from '../Icon'
import { Link } from '../Link'
import { HeaderIconProps } from './types'

export function HeaderIcon(props: HeaderIconProps) {
	const { icon, pressColor, tintColor, pressOpacity, ...rest } = props

	return (
		<Link
			{...rest}
			asChild
		>
			<Pressable>
				{({ pressed }) => (
					<Icon
						name={icon}
						size={25}
						color={pressed ? pressColor : tintColor}
						style={{ marginRight: 15, opacity: pressOpacity }}
					/>
				)}
			</Pressable>
		</Link>
	)
}

