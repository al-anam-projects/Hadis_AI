
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  headercont: {
    backgroundColor: '#04020f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  image: {
    width: 55,
    height: 55,
  },

  titleContainer: {
   
    marginLeft: 10,
  },

  title: {
    color: '#8171da',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign:"center"
  },

  subtitle: {
    color: '#9e9ea8',
    fontSize: 10,
    fontWeight:700,
    textAlign:"center"
  },

  settingsIcon: {
    padding: 8,
  },


});

export default styles;
