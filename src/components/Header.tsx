import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { Typography } from '../constants/Typography';
import { router } from 'expo-router';

type HeaderProps =
  | {
      type: 'home';
      name: string;
      avatar: ImageSourcePropType;
      arrowIcon: ImageSourcePropType;
      icon: ImageSourcePropType;
      onNamePress?: () => void;
      onQRPress?: () => void;
    }
  | {
      type: 'back';
      title: string;
      arrowIcon: ImageSourcePropType;
      icon: ImageSourcePropType;
      onBackPress?: () => void;
    };

export default function Header(props: HeaderProps) {
  if (props.type === 'home') {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={props.onNamePress}>
          <View style={styles.homeLeft}>
            <Image source={props.avatar} style={styles.avatar} />
            <Text style={[styles.name, Typography.t16]}>{props.name}</Text>
            <Image source={props.arrowIcon} style={styles.arrowIcon} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={props.onQRPress}>
          <Image source={props.icon} style={styles.qrIcon} />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          if (props.onBackPress) {
            props.onBackPress();
          } else {
            router.push('/');
          }
        }}
      >
        <Image source={props.arrowIcon} style={styles.arrowIconBack} />
      </TouchableOpacity>
      <Text style={Typography.h21}>{props.title}</Text>
      <Image source={props.icon} style={styles.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  homeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    marginRight: 12,
  },
  name: {
    marginRight: 8,
  },
  arrowIcon: {
    width: 4,
    height: 8,
    marginTop: 6,
  },
  qrIcon: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIconBack: {
    width: 6,
    height: 12,
  },
  icon: {
    width: 18,
    height: 16,
  },
});
