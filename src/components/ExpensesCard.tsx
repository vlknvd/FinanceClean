import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography } from '../constants/Typography';
import { Colors } from '../constants/Colors';

type Props = {
  month: string;
  amount: string;
};

export default function ExpensesCard({ month, amount }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={Typography.h21}>
          Expenses in <Text style={Typography.h21_secondary}>{month}</Text>
        </Text>
        <Text style={Typography.h18_medium_secondary}>${amount}</Text>
      </View>
      <View style={styles.progressContainer}>
        <View
          style={[
            styles.segment,
            { backgroundColor: Colors.accentDark, flex: 1.3 },
          ]}
        />
        <View
          style={[
            styles.segment,
            { backgroundColor: Colors.accent, flex: 1.1 },
          ]}
        />
        <View
          style={[
            styles.segment,
            { backgroundColor: Colors.accentLight, flex: 1 },
          ]}
        />
        <View
          style={[
            styles.segment,
            { backgroundColor: Colors.accentLighter, flex: 0.6 },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressContainer: {
    height: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    overflow: 'hidden',
    gap: 2,
  },
  segment: {
    height: 8,
    borderRadius: 4,
  },
});
