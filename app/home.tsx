import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import TransactionItem from '../src/components/TransactionItem';
import { Colors } from '../src/constants/Colors';
import { Typography } from '../src/constants/Typography';
import CategoriesItem from '../src/components/CategoriesItem';
import BalanceCard from '../src/components/BalanceCard';
import Header from '../src/components/Header';
import ExpensesCard from '../src/components/ExpensesCard';
import BottomTabBar from '../src/components/BottomTabBar';

export default function Home() {
  return (
    <View style={styles.container}>
      <Header
        type='home'
        name='Charlotte'
        avatar={require('../src/assets/icons/avatar.svg')}
        arrowIcon={require('../src/assets/icons/arrowRight.svg')}
        icon={require('../src/assets/icons/qr.svg')}
      />
      <View style={styles.categories}>
        <CategoriesItem
          icon={require('../src/assets/icons/travel.png')}
          title='Travel'
        />
        <CategoriesItem
          icon={require('../src/assets/icons/delivery.png')}
          title='Delivery'
        />
        <CategoriesItem
          icon={require('../src/assets/icons/bonuses.png')}
          title='Bonuses'
        />
        <CategoriesItem
          icon={require('../src/assets/icons/support.png')}
          title='Support'
        />
      </View>
      <View style={styles.cards}>
        <BalanceCard
          icon={require('../src/assets/icons/mastercard.svg')}
          type='debit'
          balance='4,098.12'
          last4='4385'
        />
        <BalanceCard
          icon={require('../src/assets/icons/mastercard.svg')}
          type='virtual'
          balance='14.71'
          last4='9081'
        />
        <TouchableOpacity
          style={styles.cardsPlusButton}
          activeOpacity={0.7}
          onPress={() => console.log('add card')}
        >
          <Text style={styles.plusText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.expenses}>
        <ExpensesCard month='June' amount='5,091' />
      </View>
      <View style={styles.transactions}>
        <View style={styles.transaction}>
          <Text style={[styles.transactionTitle, Typography.t16]}>Today</Text>
          <View style={styles.transactionCards}>
            <TransactionItem
              avatar={require('../src/assets/icons/matthew.png')}
              title='Matthew Billson'
              category='Money Transfer'
              categoryColor={Colors.accentDark}
              amount='$56.19'
              date='Jun 9, 12:08'
            />
          </View>
        </View>
        <View style={styles.transaction}>
          <Text style={[styles.transactionTitle, Typography.t16]}>
            Yesterday
          </Text>
          <View style={styles.transactionCards}>
            <TransactionItem
              avatar={require('../src/assets/icons/starbucks.png')}
              title='Starbucks'
              category='Food'
              categoryColor={Colors.accent}
              amount='$122.47'
              date='Jun 8, 19:21'
            />
            <TransactionItem
              avatar={require('../src/assets/icons/netflix.png')}
              title='Netflix'
              category='Entertainment'
              categoryColor={Colors.accentLight}
              amount='$13.17'
              date='Jun 8, 08:53'
            />
          </View>
        </View>
      </View>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingVertical: 30,
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  cards: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 24,
  },
  cardsPlusButton: {
    width: 40,
    height: 98,
    backgroundColor: Colors.border,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: { fontSize: 25, color: 'white', fontWeight: '300' },
  expenses: {
    marginTop: 24,
  },
  transactions: {
    marginTop: 32,
    gap: 24,
  },
  transaction: {},
  transactionTitle: {
    marginBottom: 10,
  },
  transactionCards: {
    gap: 4,
  },
});
