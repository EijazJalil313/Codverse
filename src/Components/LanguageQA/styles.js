import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../Utils';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: Colors.WHITEONE,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  question: {
    fontFamily: Fonts.PRIMARY_BOLD,
    fontSize: 15,
    marginBottom: 6,
  },
  answer: {
    fontFamily: Fonts.PRIMARY_REGULAR,
    fontSize: 14,
    lineHeight: 20,
  },
  emptyText: {
    fontFamily: Fonts.PRIMARY_REGULAR,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 40,
  },
});

export default styles;
