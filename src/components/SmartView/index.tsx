
import { Fragment } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { SmartViewProps } from './types'

export function SmartView(props: SmartViewProps) {
	return (
		<ScrollView contentContainerStyle={styles.container}>
			{props.children?.map((item, index) => {
				return (
					<Fragment key={index}>
						{item}
					</Fragment>
				)
			})}
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 10,
		margin: 10,
	}
})
