import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Typography } from '../constants/Typography';

type Tab = 'home' | 'payments' | 'history' | 'analytics' | 'chats';

const tabIcons = {
  home: {
    inactive: require('../assets/tabs/home.svg'),
    active: require('../assets/tabs/home-orange.svg'),
  },
  payments: {
    inactive: require('../assets/tabs/payment.svg'),
    active: require('../assets/tabs/payment-orange.svg'),
  },
  history: {
    inactive: require('../assets/tabs/history.svg'),
    active: require('../assets/tabs/history-orange.svg'),
  },
  analytics: {
    inactive: require('../assets/tabs/analytics.svg'),
    active: require('../assets/tabs/analytics-orange.svg'),
  },
  chats: {
    inactive: require('../assets/tabs/chats.svg'),
    active: require('../assets/tabs/chats-orange.svg'),
  },
};

export default function BottomTabBar() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const tabs: { name: Tab; label: string }[] = [
    { name: 'home', label: 'Home' },
    { name: 'payments', label: 'Payments' },
    { name: 'history', label: 'History' },
    { name: 'analytics', label: 'Analytics' },
    { name: 'chats', label: 'Chats' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map(({ name, label }) => {
          const isActive = activeTab === name;
          const icon = isActive
            ? tabIcons[name].active
            : tabIcons[name].inactive;

          return (
            <TouchableOpacity
              key={name}
              style={styles.tab}
              activeOpacity={0.7}
              onPress={() => setActiveTab(name)}
            >
              <Image source={icon} style={styles.icon} resizeMode='contain' />
              <Text
                style={[
                  Typography.t12_regular,
                  isActive && Typography.t12_accent,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  tabBar: {
    flexDirection: 'row',
    paddingVertical: 6,
    height: 57,
    justifyContent: 'space-between',
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
