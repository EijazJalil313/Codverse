import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../Utils';

const styles = StyleSheet.create({
	overlay: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: Colors?.BLACKTRANSPARENT2,
		zIndex: 1,
	},
	card: {
		minWidth: 140,
		paddingVertical: 16,
		paddingHorizontal: 20,
		borderRadius: 12,
		backgroundColor: Colors?.WHITEONE,
		alignItems: 'center',
		elevation: 4,
		shadowColor: Colors?.BLACK,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 3,
	},
	text: {
		marginTop: 10,
		fontFamily: Fonts?.PRIMARY_MEDIUM,
		fontSize: 14,
		color: Colors?.BLACK,
	},
	spinner: {
		color: Colors?.PRIMARY,
	},
});

export default styles;
