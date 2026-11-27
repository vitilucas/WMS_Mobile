/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	depositContainer: {
		width: '100%',
		height: 60,
		justifyContent: 'center',
		alignItems: 'center',
	},
	depositText: {
		fontSize: 26,
		fontWeight: 'bold',
		color: '#fff',
	},
	itemContainer: {
		flex: 1,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: '#ccc',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 10,
		overflow: 'hidden',
	},
	itemTextContainer: {
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 10,
		borderRadius: 6,
		zIndex: 60,
		width: '100%',
		shadowColor: '#000000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.6,
		shadowRadius: 3.84,
		elevation: 4,
	},
	itemTextTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#000',
	},
	itemActionContainer: {
		flex: 1,
		width: '100%',
		justifyContent: 'center',
		alignItems: 'center',
	},
	modal: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#000000aa',
		padding: 20,
	},
	modalContent: {
		backgroundColor: '#fff',
		padding: 20,
		borderRadius: 10,
		width: '100%',
	},
	modalTitleContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		paddingVertical: 6,
		marginBottom: 10,
		borderRadius: 5,
	},
	modalTitle: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#fff',
	},
	modalInputContainer: {
		flexDirection: 'column',
		gap: 10,
	},
	modalButtons: {
		flexDirection: 'row',
		justifyContent: 'flex-end',
		gap: 10,
		marginTop: 10,
		paddingLeft: '20%',
	},
	button: {
		flex: 1,
		borderRadius: 5,
	},
})
