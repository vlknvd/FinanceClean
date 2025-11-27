import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { Typography } from '../constants/Typography';
import { Colors } from '../constants/Colors';

type FilterGroupProps = {
  filters: { title: string }[];
};

export default function FilterGroup({ filters }: FilterGroupProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const animatedLeft = useRef(new Animated.Value(0)).current;
  const filterPositions = useRef<number[]>([]);
  const filterWidths = useRef<number[]>([]);
  const lineWidth = 41;
  const initialized = useRef(false);

  const onPress = (index: number) => {
    setActiveIndex(index);

    const x = filterPositions.current[index] ?? 0;
    const width = filterWidths.current[index] ?? 0;

    const centerX = x + width / 2;

    Animated.spring(animatedLeft, {
      toValue: centerX - lineWidth / 2,
      useNativeDriver: false,
    }).start();
  };

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.grayBorder, { width: screenWidth }]} />
      <View style={styles.container}>
        {filters.map((filter, index) => (
          <TouchableOpacity
            key={filter.title}
            onPress={() => onPress(index)}
            onLayout={(e) => {
              const { x, width } = e.nativeEvent.layout;
              filterPositions.current[index] = x;
              filterWidths.current[index] = width;
              if (index === 0 && !initialized.current) {
                const centerX = x + width / 2;
                animatedLeft.setValue(centerX - lineWidth / 2);
                initialized.current = true;
              }
            }}
            style={styles.filter}
          >
            <Text
              style={[
                Typography.t12_regular_gray_dark,
                index === activeIndex && Typography.t12_accent,
                { marginBottom: 10 },
              ]}
            >
              {filter.title}
            </Text>
          </TouchableOpacity>
        ))}

        <Animated.View
          style={[styles.lineActive, { left: animatedLeft, width: lineWidth }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    position: 'relative',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'relative',
  },
  filter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  lineActive: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    backgroundColor: Colors.accent,
    borderRadius: 1,
  },
  grayBorder: {
    position: 'absolute',
    bottom: 0,
    left: -16,
    height: 1,
    backgroundColor: Colors.border,
  },
});
