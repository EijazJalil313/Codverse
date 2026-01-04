import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../Utils';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'stretch',
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  illustration: {
    width: 140,
    height: 140,
    marginBottom: 16,
  },
  title: {
    fontFamily: Fonts.PRIMARY_BOLD,
    fontSize: 18,
    textAlign: 'left',
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: Fonts.PRIMARY_REGULAR,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  star: {
    fontSize: 24,
    color: Colors.PRIMARY,
    marginHorizontal: 4,
  },
  starActive: {
    color: Colors.BRIGHTRED,
  },
  sectionLabel: {
    fontFamily: Fonts.PRIMARY_MEDIUM,
    fontSize: 14,
    marginBottom: 8,
  },
  photosRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  photoBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.LIGHTGREY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: Colors.WHITE,
  },
  photoBoxFilled: {
    backgroundColor: Colors.VERYLIGHTGREY,
  },
  photoIcon: {
    fontSize: 18,
    color: Colors.DARKGREY,
  },
  commentInput: {
    width: '100%',
    height: 110,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.LIGHTGREY,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: Fonts.PRIMARY_REGULAR,
    fontSize: 14,
    textAlignVertical: 'top',
    marginBottom: 20,
    backgroundColor: Colors.WHITE,
  },
  primaryButton: {
    marginTop: 4,
    backgroundColor: Colors.LIGHTGREEN,
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontFamily: Fonts.PRIMARY_MEDIUM,
    fontSize: 14,
    color: Colors.WHITEONE,
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.BLACKTRANSPARENT2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    borderRadius: 18,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: Colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  modalTitle: {
    fontFamily: Fonts.PRIMARY_BOLD,
    fontSize: 18,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontFamily: Fonts.PRIMARY_REGULAR,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 18,
  },
});

export default styles;
