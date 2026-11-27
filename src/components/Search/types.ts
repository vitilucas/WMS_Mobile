import { SearchbarProps } from '@hproinformatica/hpro-components'
import { ColorValue } from 'react-native'

export type SearchIconContainerProps = {
	onPress: () => void
	color: ColorValue
}

export type SearchIconInputProps = {
	stage: 'clear' | 'default' | 'disabled'
	onPress: () => void
	color: ColorValue
}

export type SearchSearchbarProps = SearchbarProps & { color: ColorValue }
