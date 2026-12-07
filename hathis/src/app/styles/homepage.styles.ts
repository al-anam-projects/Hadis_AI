
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0D0B24',
    padding: 15,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  heading: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  subHeading: {
    color: '#aaa',
    fontSize: 12,
  },

  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  language:{

    flexDirection:"row",
    alignItems:'center',
    justifyContent:'center',
    gap:10
  },

  l_text:{

     color:'#A78BFA',
     fontWeight:600,


  },

  // CENTER

  center_top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },

  mic_circle: {
    borderColor: '#A78BFA',
    borderWidth: 4,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    margin: 10,

    position: 'relative',
  },

  // NEW ANIMATED CIRCLE

  outerCircle: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#A78BFA',
    backgroundColor: 'rgba(167, 139, 250, 0.15)',
  },

  
  // ----------- center bottom --------------
  center_bottom:{

    marginTop:20,
    flexDirection:'column',
    alignItems:'center',
    justifyContent:'center'

  },

  cb_text1:{

    color:'white',
    fontSize:20,
    fontWeight:500

  },
  cb_text2:{
    
    color:'#96949b',
    fontWeight:500

    
  },

  cb_text3:{

    color:'#a8f84d',
    fontWeight:500,
    fontSize:15,
    borderWidth:1,
    borderColor:'#483777',
    padding:4,
    marginTop:10,
    width:140,
    textAlign:"center",
    borderRadius:10,
    backgroundColor:'#303146'
    
    
    
  },


  // ------------------------- botoom bar -------------------
  bottom_bar:{
     
    marginTop:50

  },

  bottom_text:{

    color:'#c6c3ce',
    fontWeight:600,
    
  },

  // QUICK ACTIONS

  quick_container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  quick_item: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flex: 1,
  },

  quick_icon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#17133D',
    borderWidth: 1,
    borderColor: '#483777',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quick_name: {
    color: '#c6c3ce',
    fontSize: 11,
    fontWeight: '500',
  },

});

export default styles;
