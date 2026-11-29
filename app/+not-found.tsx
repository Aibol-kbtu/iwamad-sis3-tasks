import { StyleSheet, Pressable, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';

export default function NotFoundPage() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <Text style={styles.buttonText}>Page not found</Text>
      <Pressable onPress={() => router.replace('/')} style={ pressed => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>Go back to home</Text>
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        minHeight: 44,
        backgroundColor: '#eee',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
        justifyContent: 'center',
    },
    buttonPressed: {
        backgroundColor: '#ccc',
    },
    buttonText: {
        color: 'blue',
        fontSize: 16,
    }
})