import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/src/constants/Colors';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.replace('/home')}>
        <Text style={styles.btn}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/notifications')}>
        <Text style={styles.btn}>Notifications</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    backgroundColor: Colors.background,
  },
  btn: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
});
