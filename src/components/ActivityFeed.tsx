import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
  Dimensions,
} from 'react-native';
import { Typography } from '../constants/Typography';
import { Colors } from '../constants/Colors';

type ActivityType = 'received' | 'sent' | 'promo' | 'security';

export interface ActivityItem {
  id?: string | number;
  type: ActivityType;
  title: string;
  subtitle?: string;
  amount?: string;
  cardLast4?: string;
  balanceAfter?: string;
  time: string;
  date: string;
  category: string;
  avatar?: ImageSourcePropType;
  icon?: ImageSourcePropType;
}

interface ActivityFeedProps {
  transactions: ActivityItem[];
}

export default function ActivityFeed({ transactions }: ActivityFeedProps) {
  const normalizeDate = (str: string) =>
    str.trim().replace(/\s+/g, ' ').toUpperCase();
  const groups: Record<string, ActivityItem[]> = {};

  transactions.forEach((tx) => {
    const key = normalizeDate(tx.date);
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  });

  const orderedGroups = Object.entries(groups);
  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={styles.container}>
      {orderedGroups.map(([date, items], groupIndex) => (
        <View key={date} style={styles.activity}>
          <Text style={Typography.t12_upper}>{date}</Text>
          {items.map((item) => (
            <View key={item.id ?? item.title} style={styles.row}>
              <View style={styles.iconWrapper}>
                {item.avatar ? (
                  <Image source={item.avatar} style={styles.avatar} />
                ) : item.icon ? (
                  <Image source={item.icon} style={styles.icon} />
                ) : (
                  ''
                )}
              </View>

              <View style={styles.content}>
                <Text style={Typography.t14_medium_white}>{item.title}</Text>

                {item.subtitle ? (
                  <Text style={Typography.t14_gray_dark}>{item.subtitle}</Text>
                ) : (
                  <>
                    {item.amount && (
                      <Text style={Typography.h21_secondary}>
                        {item.amount}
                      </Text>
                    )}

                    {item.cardLast4 && (
                      <Text style={Typography.t14_gray_dark}>
                        Debit •••• {item.cardLast4}
                      </Text>
                    )}

                    {item.balanceAfter && (
                      <Text style={Typography.t14_gray_dark}>
                        ${item.balanceAfter}
                      </Text>
                    )}

                    <Text style={Typography.t12_regular_gray_dark}>
                      {item.time} • {item.category}
                    </Text>
                  </>
                )}
              </View>

              <View style={styles.right}>
                {item.type === 'received' && <View style={styles.orangeDot} />}
              </View>
            </View>
          ))}
          <View style={[styles.grayBorder, { width: screenWidth }]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  activity: {
    paddingVertical: 16,
    gap: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatar: { width: 42, height: 42, borderRadius: 16 },
  icon: { width: 42, height: 42 },
  content: {
    flex: 1,
    marginLeft: 12,
    gap: 6,
  },
  right: { alignItems: 'flex-end' },
  orangeDot: {
    width: 6,
    height: 6,
    borderRadius: 100,
    backgroundColor: Colors.accent,
    marginTop: 6,
  },
  grayBorder: {
    position: 'absolute',
    bottom: 0,
    left: -16,
    height: 1,
    backgroundColor: Colors.border,
  },
});
