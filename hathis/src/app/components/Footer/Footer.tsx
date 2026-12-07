
import { View, Text, Pressable } from 'react-native';
import { usePathname, router } from 'expo-router';

import {
  Home,
  MessagesSquare,
  UserRound,
} from 'lucide-react-native';

import styles from './Footer.styles';

export default function Footer() {

  const pathname = usePathname();

  const tabs = [
    {
      name: 'Home',
      path: '/homepage/homepage',
      Icon: Home,
    },
    {
      name: 'Chats',
      path: '/conversation/convo',
      Icon: MessagesSquare,
    },
    {
      name: 'Profile',
      path: '/profile',
      Icon: UserRound,
    },
  ];

  return (
    <View style={styles.footerContainer}>

      {tabs.map((tab) => {

        const isActive = pathname === tab.path;
        const Icon = tab.Icon;

        return (
          <Pressable
            key={tab.path}
            style={styles.tab}
            onPress={() => router.navigate(tab.path)}
          >
            <Icon
              size={23}
              color={isActive ? '#A78BFA' : '#aa9f9f'}
              strokeWidth={isActive ? 2.5 : 2}
            />

            <Text
              style={[
                styles.tabText,
                isActive && styles.activeText,
              ]}
            >
              {tab.name}
            </Text>

            {isActive && <View style={styles.activeIndicator} />}

          </Pressable>
        );
      })}

    </View>
  );
}
