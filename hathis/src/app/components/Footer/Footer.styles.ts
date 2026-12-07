
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(13, 11, 36, 0.95)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(15, 9, 36, 0.3)',
    paddingVertical: 5,
    margin: 4,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    gap: 4,
  },

  tabText: {
    color: '#aa9f9f',
    fontSize: 11,
  },

  activeText: {
    color: '#A78BFA',
    fontWeight: '700',
  },

  activeIndicator: {
    width: 20,
    height: 3,
    borderRadius: 10,
    backgroundColor: '#A78BFA',
    marginTop: 2,
  },

});

export default styles;
