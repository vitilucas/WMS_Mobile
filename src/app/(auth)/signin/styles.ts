/* Dependencies */
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 15,
		height: '100%',
		padding: 10,
	},
	logoContainer: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	logo: {
		height: 200,
		resizeMode: 'contain',
		width: '80%',
	},
	inputContainer: {
		gap: 15,
	},
	buttonItem: {
		alignItems: 'center',
		flexDirection: 'row',
		gap: 15,
		justifyContent: 'center',
		marginTop: 5,
	},
})
