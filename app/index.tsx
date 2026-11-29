import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native';
import { useTasks } from '../src/context/TasksContext';
import { useRouter } from 'expo-router';
import type { Task } from '../src/data/tasks';

export default function App() {
  const { tasks, removeTask } = useTasks();
  const router = useRouter();

  const keyExtractor = (item: Task) => item.id.toString();

  const renderItem = ({ item }: { item: Task }) => (
    <Pressable
      onLongPress={() => removeTask(item.id)}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => router.push(`/tasks/${item.id}`)}
    >
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.date}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        data={tasks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        
        ListHeaderComponent={() => (
          <View>
          <Pressable style={({ pressed }) => [ styles.button, pressed && styles.buttonPressed,]} onPress={() => router.push('/new')}>
            <Text style={styles.buttonText}>New Task</Text>
          </Pressable>
          <Text style={styles.buttonText}>Long-press a task to delete it</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View>
            <Text style={styles.emptyText}>No tasks yet.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  row: {
    backgroundColor: '#946cfa',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    minHeight: 44,
  },
  rowPressed: {
    backgroundColor: '#824bf9',
  },
  title: {
    fontSize: 32,
  },
  button: {
    backgroundColor: '#946cfa',
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  buttonPressed: {
    backgroundColor: '#824bf9',
  },
  buttonText: {
    fontSize: 18,
    color: '#373df7',
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
});