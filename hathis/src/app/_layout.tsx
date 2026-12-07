
import { Stack } from 'expo-router';
import { View } from 'react-native';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: '#0D0B24' }}
        edges={['top', 'left', 'right']}
      >

        {/* Fixed Header */}
        <Header />

        {/* Middle Content */}
        <View style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: '#0D0B24',
              },
            }}
          />
        </View>

        {/* Fixed Bottom Footer */}
        <Footer />

      </SafeAreaView>
    </SafeAreaProvider>
  );
}
