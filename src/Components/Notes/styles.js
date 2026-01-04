import { StyleSheet } from 'react-native';
import { Colors } from '../../Utils';
import Fonts from '../../Utils/Fonts';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  inputCard: {
    width: '92%',
    alignSelf: 'center',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 12,
    backgroundColor: Colors.VERYLIGHTGREY,
  },
  titleInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.LIGHTGREY,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: Fonts.poppinsMedium,
    fontSize: 14,
    marginBottom: 8,
    backgroundColor: Colors.WHITE,
  },
  bodyInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.LIGHTGREY,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontFamily: Fonts.poppinsRegular,
    fontSize: 13,
    minHeight: 80,
    maxHeight: 140,
    marginBottom: 10,
    backgroundColor: Colors.WHITE,
    textAlignVertical: 'top',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  noteCard: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  noteTitle: {
    fontFamily: Fonts.poppinsMedium,
    fontSize: 14,
    marginBottom: 4,
  },
  noteBody: {
    fontFamily: Fonts.poppinsRegular,
    fontSize: 13,
  },
  noteActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionText: {
    fontFamily: Fonts.poppinsMedium,
    fontSize: 12,
    marginLeft: 16,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontFamily: Fonts.poppinsRegular,
    fontSize: 13,
    textAlign: 'center',
  },
});

export default styles;
