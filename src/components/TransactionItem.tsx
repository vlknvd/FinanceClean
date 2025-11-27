import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

type Props = {
  avatar?: ImageSourcePropType;
  icon?: string;
  title: string;
  category: string;
  categoryColor: string;
  amount: string;
  date: string;
  onPress?: () => void;
};

export default function TransactionItem({
  avatar,
  icon,
  title,
  category,
  categoryColor,
  amount,
  date,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.left}>
        <Image source={avatar} style={styles.image} resizeMode='cover' />
      </View>
      <View style={styles.center}>
        <Text style={Typography.t14}>{title}</Text>
        <View style={styles.categoryRow}>
          <View style={[styles.dot, { backgroundColor: categoryColor }]}></View>
          <Text style={Typography.t14_gray_light}>{category}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={Typography.t14_medium_white}>{amount}</Text>
        <Text style={[Typography.t14_gray_light, styles.date]}>{date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    paddingHorizontal: 16,
    backgroundColor: Colors.transaction,
    borderRadius: 16,
  },
  left: {
    marginRight: 12,
  },
  image: {
    width: 36,
    height: 36,
    borderRadius: 12,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 50,
    marginTop: 3,
    marginRight: 4,
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  date: {
    marginTop: 4,
  },
});
