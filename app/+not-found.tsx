import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useStrings } from '@/hooks/useStrings';

export default function NotFoundScreen() {
  const { getCommonString } = useStrings();

  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.text}>{getCommonString('navigation.notFound', "This screen doesn't exist.")}</Text>
        <Link href="/" style={styles.link}>
          <Text>{getCommonString('navigation.goHome', 'Go to home screen!')}</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: 600,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
