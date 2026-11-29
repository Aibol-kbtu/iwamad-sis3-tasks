import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';



export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, removeTask } = useTasks();
  const router = useRouter();
  const task = tasks.find((t) => t.id === Number(id));
  if (!task) {
    return (
    <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic">
        <Text>Task not found</Text>
        <Stack.Screen options={{ title: 'Not Found' }} />
    </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic">
      <Stack.Screen options={{ title: task.title }} />
      <Text>{task.title}</Text>
      <Text>{task.date}</Text>
      <Text>{task.place}</Text>
      <Text>{task.room}</Text>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={() => {
        router.back();
        removeTask(task.id);
      }}>
        <Text style={styles.buttonText}>Delete Task</Text>
      </Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
    button: {
        backgroundColor: '#946cfa',
        minHeight: 44,
        justifyContent: 'center',
        padding: 10,
        borderRadius: 5,
    },
    buttonPressed: {
        backgroundColor: '#824bf9',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        alignSelf: 'center',
        marginTop: 5,
    }
})