import {Pressable,StyleSheet,KeyboardAvoidingView,Platform,Text,TextInput,View } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const saveTask = () => {
    const trimmedTitle = title.trim();

    if (trimmedTitle === '') {
      setError('Title is required');
      return;
    }

    addTask(trimmedTitle);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setError('');
          }}
          placeholder="Task title"
          returnKeyType="done"
          onSubmitEditing={saveTask}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          onPress={saveTask}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Save</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#946cfa',
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    padding: 10,
    marginTop: 16,
  },
  buttonPressed: {
    backgroundColor: '#824bf9',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});