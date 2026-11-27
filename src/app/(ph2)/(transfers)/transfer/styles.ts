/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	searchbar: {
		padding: 8,
		gap: 10,
	},
	floatingButtonContainer: {
		backgroundColor: 'transparent',
		bottom: 10,
		flexDirection: 'column',
		justifyContent: 'flex-end',
		position: 'absolute',
		right: 0,
	},
	floatingButtonItem: {
		margin: 5,
	},
	modal: {
		alignItems: 'center',
		flex: 1,
		justifyContent: 'center',
	},
	dialog: {
		borderRadius: 8,
		gap: 10,
		padding: 10,
		width: '95%',
	}
})
