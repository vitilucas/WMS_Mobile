/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	filterbar: {
		padding: 8,
		flexDirection: 'row',
		gap: 4,
		borderBottomColor: 'gray',
	},
	searchbar: {
		padding: 8,
		gap: 10,
	},
	item: {
		margin: 8,
	},
	title: {
		fontFamily: 'roboto',
		fontSize: 20,
		fontWeight: 'normal',
	},
	titleBold: {
		fontFamily: 'roboto',
		fontSize: 20,
	},
	positionContainer: {
		justifyContent: 'center',
		alignItems: 'center',
		width: '100%',
		height: 50,
	},
})
