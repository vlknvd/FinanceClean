import ActivityFeed, { ActivityItem } from '@/src/components/ActivityFeed';
import BottomTabBar from '@/src/components/BottomTabBar';
import FilterGroup from '@/src/components/FilterGroup';
import Header from '@/src/components/Header';
import { StyleSheet, View } from 'react-native';

export default function Notifications() {
  const transactions: ActivityItem[] = [
    {
      date: 'Today, 17 June',
      type: 'received',
      title: 'Received from Anna',
      amount: '+$110',
      cardLast4: '4385',
      balanceAfter: '4,098.12',
      time: '17 June 2025, 17:49',
      category: 'Payments',
      avatar: require('../src/assets/activities/anna.png'),
    },
    {
      date: 'YESTERDay, 16 JunE',
      type: 'promo',
      title: 'See our limited offer!',
      subtitle: "Would you like to visit new countries?\nMaybe it's your time!",
      time: '16 June 2025, 23:08',
      category: 'Travel',
      icon: require('../src/assets/activities/icon.svg'),
    },
    {
      date: 'YESTERDay, 16 JunE',
      type: 'sent',
      title: 'Sent to ··· 2041',
      amount: '-$14.62',
      cardLast4: '4385',
      balanceAfter: '3,987.5',
      time: '16 June 2025, 06:18',
      category: 'Payments',
      icon: require('../src/assets/activities/iconSent.svg'),
    },
    {
      date: '24 MARCH, 2025',
      type: 'security',
      title: 'New login into account',
      subtitle:
        'You have logged in from a new location:\niOS 26.0.1 · 109.255.84.7 · Spain',
      time: '24 March 2025, 15:44',
      category: 'Security',
      icon: require('../src/assets/activities/iconAccount.svg'),
    },
  ];

  return (
    <View style={styles.container}>
      <Header
        type='back'
        title='Notifications'
        arrowIcon={require('../src/assets/icons/arrowBack.svg')}
        icon={require('../src/assets/icons/icon.svg')}
      />
      <View style={styles.filters}>
        <FilterGroup
          filters={[
            { title: 'All' },
            { title: 'Payments' },
            { title: 'System' },
            { title: 'Delivery' },
            { title: 'Travel' },
          ]}
        />
      </View>
      <View>
        <ActivityFeed transactions={transactions} />
      </View>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 30,
  },
  filters: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
