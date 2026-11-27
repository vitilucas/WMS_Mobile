/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	searchbar: {
		padding: 8,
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
	info: {
		fontSize: 16,
	},
	infoBold: {
		fontSize: 16,
		fontWeight: 'bold',
	},
	buttons: {
		gap: 6,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'flex-end',
		alignItems: 'center',
		padding: 8,
	},
	buttonDelete: {
		width: '30%',
	},
	buttonFinalize: {
		width: '30%',
	},
	floating: {
		backgroundColor: 'transparent',
		bottom: 10,
		justifyContent: 'flex-end',
		position: 'absolute',
		right: 0,
	},
})
