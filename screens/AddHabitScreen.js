import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function AddHabitScreen({ navigation, route }) {
  const [name, setName] = useState('');
  const { addHabit } = route.params || {};

  const handleAdd = () => {
    if (!name.trim()) {
      Alert.alert('❌ Ошибка', 'Пожалуйста, введите название привычки');
      return;
    }

    const newHabit = {
      id: Date.now(),
      name: name.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    if (addHabit) {
      addHabit(newHabit);
    }

    navigation.goBack();
  };

  const handleCancel = () => {
    Alert.alert(
      'Отмена',
      'Вы уверены, что хотите отменить добавление?',
      [
        { text: 'Продолжить', style: 'cancel' },
        { text: 'Отменить', onPress: () => navigation.goBack() }
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>✨ Новая привычка</Text>
        
        <Text style={styles.label}>Название привычки</Text>
        <TextInput
          style={styles.input}
          placeholder="Например: Бегать по утрам"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleAdd}
          maxLength={50}
        />
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>💡 Совет:</Text>
          <Text style={styles.infoText}>
            Начните с простых привычек, которые легко выполнять каждый день. Маленькие шаги ведут к большим результатам!
          </Text>
        </View>

        <View style={styles.tipContainer}>
          <Text style={styles.tipText}>
            ⚡ Примеры: «Пить воду», «Читать 10 минут», «Сделать зарядку»
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancel}
        >
          <Text style={styles.cancelButtonText}>Отмена</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.addButton, !name.trim() && styles.disabledButton]}
          onPress={handleAdd}
          disabled={!name.trim()}
        >
          <Text style={styles.addButtonText}>Добавить</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 20,
  },
  infoContainer: {
    backgroundColor: '#e3f2fd',
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 4,
  },
  infoText: {
    color: '#1976d2',
    fontSize: 14,
    lineHeight: 20,
  },
  tipContainer: {
    backgroundColor: '#fff3e0',
    padding: 12,
    borderRadius: 12,
  },
  tipText: {
    color: '#f57c00',
    fontSize: 13,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  addButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#4caf50',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
});