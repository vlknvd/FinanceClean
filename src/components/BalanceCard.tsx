import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { Typography } from '../constants/Typography';

type CardType = 'debit' | 'virtual';

type Props = {
  icon: ImageSourcePropType;
  type: CardType;
  balance: string;
  last4: string;
  onPress?: () => void;
};

export default function BalanceCard({
  icon,
  type,
  balance,
  last4,
  onPress,
}: Props) {
  const isDebit = type === 'debit';
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={onPress}
      disabled={!onPress}
    >
      <ImageBackground
        source={
          isDebit
            ? require('../assets/debitCard.png')
            : require('../assets/virtualCard.png')
        }
        imageStyle={{ borderRadius: 16 }}
        style={styles.card}
      >
        <Image source={icon} style={styles.icon} />

        <Text style={Typography.h18_medium}>${balance}</Text>

        <View style={styles.footer}>
          <Text style={Typography.t14}>{isDebit ? 'Debit' : 'Virtual'}</Text>
          <Text style={Typography.t14}>•• {last4}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 142,
    height: 98,
    padding: 12,
    justifyContent: 'space-between',
  },
  icon: {
    width: 26,
    height: 16,
    marginBottom: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
