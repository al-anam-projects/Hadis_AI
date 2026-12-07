
import { View, Text, Animated, Easing } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { AudioLines, Globe, Globe2Icon, MicIcon } from 'lucide-react-native';
import { useState, useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';

import styles from '../styles/homepage.styles';

export default function Homepage() {

  

  const quick = [

    {
      icon: "logo-whatsapp",
      name: "WhatsApp"
    },

    {
      icon: "logo-youtube",
      name: "Youtube"
    },
    {
      icon: "call-outline",
      name: "Call"
    },
    {
      icon: "partly-sunny-outline",
      name: "Weather"
    },
    {
      icon: "alarm-outline",
      name: "Alarm"
    },
  ]

  const [language, setLanguage] = useState('English');

  // Animation value
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {

    const animation = Animated.loop(

      Animated.parallel([

        Animated.timing(scale, {
          toValue: 1.6,
          duration: 1200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(opacity, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),

      ])

    );

    animation.start();

    return () => animation.stop();

  }, []);

  return (
    <View style={styles.container}>

      {/* -------- top bar -------- */}

      <View style={styles.topBar}>

        <View>
          <Text style={styles.heading}>Good Morning</Text>
          <Text style={styles.subHeading}>
            I'm HADIS here to help you
          </Text>
        </View>

        <View style={styles.dropdownContainer}>
        

          <View style={styles.language}>
            <Globe2Icon color="blue" size={20}/>
            <Text style={styles.l_text} >English</Text>
          </View>
        </View>

      </View>


      {/* --------------- center ------------- */}

      <View>

        {/* ------------- center top -------------- */}

        <View style={styles.center_top}>

          <AudioLines color="#7d72cc" size={100} />

          <View style={styles.mic_circle}>

            {/* ANIMATED OUTER CIRCLE */}

            <Animated.View
              style={[
                styles.outerCircle,
                {
                  transform: [{ scale: scale }],
                  opacity: opacity,
                },
              ]}
            />

            {/* MIC ICON - SAME POSITION */}

            <MicIcon color="#7d72cc" size={100} />

          </View>

          <AudioLines color="#7d72cc" size={100} />

        </View>


        {/* ----------------- CENETR BOTTOM -------------- */}
        <View style={styles.center_bottom}>
          <Text style={styles.cb_text1}>Tap to Speak</Text>
          <Text style={styles.cb_text2}>or say "Hey Hadis" </Text>

          <Text style={styles.cb_text3}>Ready to Listen</Text>
        </View>



        {/* --------------- bottom bar ----------------- */}
        <View style={styles.bottom_bar}>

          <Text style={styles.bottom_text}>Quick Actions</Text>

          <View style={styles.quick_container}>

            {
              quick.map((item, index) => {

                return (

                  <View key={index} style={styles.quick_item}>

                    <View style={styles.quick_icon}>
                      <Ionicons
                        name={item.icon}
                        size={25}
                        color="#A78BFA"
                      />
                    </View>

                    <Text style={styles.quick_name}>
                      {item.name}
                    </Text>

                  </View>
                );
              })
            }

          </View>

        </View>

      </View>



{/* ----------------- end ---------------------------- */}
    </View>
  );
}
