
import { View, Text, Image, Pressable } from 'react-native';
import { Settings } from 'lucide-react-native';
import styles from './Header.styles';

export default function Header() {
  return (
    <View style={styles.headercont}>

      <Image
        source={require('../../../../assets/images/logo.png')}
        resizeMode="contain"
        style={styles.image}
      />

      <View style={styles.titleContainer}>
        <Text style={styles.title}>HADIS AI</Text>
        <Text style={styles.subtitle}>
          Your personal assistant
        </Text>
      </View>

      <Pressable style={styles.settingsIcon}>
        <Settings size={24} color="#FFFFFF" />
      </Pressable>

    </View>
  );
}
