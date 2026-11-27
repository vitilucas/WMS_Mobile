import { Button, useTheme } from '@hproinformatica/hpro-components'
import { router } from 'expo-router'
import { StyleSheet } from 'react-native'
import { Icon } from '../Icon'
import { Text } from '../Text'
import { SmartButtonProps } from './types'

export function SmartButton(props: SmartButtonProps) {
	const { visible = true } = props

	/* Contexts */
	const theme = useTheme()

	return (
		<Button
			onPress={() => {
				router.push(props.route as any)
			}}
			style={{
				...styles.button,
				display: visible ? 'flex' : 'none',
			}}
		>
			<Text />
			<Icon
				name={props.icon}
				size={50}
				color={theme.value.primaryText}
			/>
			<Text style={styles.text}>
				{props.title}
			</Text>
		</Button>
	)
}

const styles = StyleSheet.create({
	button: {
		flex: 1,
		flexBasis: '48%',
		flexDirection: 'column',
		height: 120,
	},
	text: {
		color: 'white',
		fontSize: 14,
		fontWeight: 'bold',
		textAlign: 'center',
	}
})
