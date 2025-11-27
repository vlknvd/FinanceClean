import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Typography } from '../constants/Typography';

type Props = {
  icon: ImageSourcePropType;
  title: string;
};

export default function CategoriesItem({ icon, title }: Props) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.7}>
      <Image source={icon} style={styles.image} resizeMode='cover' />
      <Text style={Typography.t14_medium_white}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  image: {
    width: 24,
    height: 24,
  },
});
