import { Searchbar } from '@hproinformatica/hpro-components'
import { Fragment } from 'react'
import { Icon } from '../Icon'
import { View } from '../View'
import { styles } from './styles'
import { SearchIconContainerProps, SearchIconInputProps, SearchSearchbarProps } from './types'

export function SearchIconContainer(props: SearchIconContainerProps) {
	return (
		<Icon
			color={props?.color}
			name={'chevron-left'}
			size={30}
			onPress={props.onPress}
		/>
	)
}

export function SearchIconInput(props: SearchIconInputProps) {
	return (
		<Icon
			color={props?.color}
			name={props.stage === 'clear' ? 'close' : 'magnify'}
			size={30}
			onPress={props.onPress}
		/>
	)
}

export function SearchSearchbar(props: SearchSearchbarProps) {
	const { color, ...rest } = props

	return (
		<Fragment>
			<View style={styles.searchbar}>
				<Searchbar
					{...rest}
					Icon={({ stage, onPress }) => (
						<Icon
							color={color}
							name={stage === 'clear' ? 'close' : 'magnify'}
							size={30}
							onPress={onPress}
						/>
					)}
				/>
			</View>
		</Fragment>
	)
}
