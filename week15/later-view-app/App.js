import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Linking, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { gemmaService } from './src/services/GemmaService';

const STORAGE_KEY = '@later_view_data';

export default function App() {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setItems(JSON.parse(jsonValue));
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to load data');
    }
  };

  const saveData = async (newItems) => {
    try {
      const jsonValue = JSON.stringify(newItems);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
      setItems(newItems);
    } catch (e) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  const addItem = () => {
    if (!title || !url) {
      Alert.alert('Error', 'Title and URL are required');
      return;
    }
    const newItem = {
      id: Date.now().toString(),
      title,
      url,
      description,
    };
    const newItems = [newItem, ...items];
    saveData(newItems);
    setTitle('');
    setUrl('');
    setDescription('');
  };

  const recommendTitle = async () => {
    if (aiLoading) {
      return;
    }
    if (!url || url.trim() === '') {
      Alert.alert('오류', 'URL을 입력해 주세요.');
      return;
    }
    if (!description || description.trim() === '') {
      Alert.alert('오류', '설명을 입력해 주세요.');
      return;
    }
    setAiLoading(true);
    try {
      const suggested = await gemmaService.recommendTitle(url, description);
      setTitle(suggested);
    } catch (e) {
      Alert.alert('오류', '제목 추천에 실패했습니다. 직접 입력 후 저장해 주세요.');
    } finally {
      setAiLoading(false);
    }
  };

  const deleteItem = (id) => {
    const newItems = items.filter((item) => item.id !== id);
    saveData(newItems);
  };

  const openLink = (url) => {
    Linking.openURL(url).catch((err) => Alert.alert('Error', 'Cannot open URL'));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>나중에 보기</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="제목"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="URL (http://...)"
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
          keyboardType="url"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="설명"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <TouchableOpacity style={styles.addButton} onPress={addItem}>
          <Text style={styles.buttonText}>저장하기</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.addButton, styles.aiButton, aiLoading && { opacity: 0.6 }]} onPress={recommendTitle} disabled={aiLoading}>
          <Text style={styles.buttonText}>{aiLoading ? '추천 중...' : 'AI 제목 추천'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.cardContent} 
              onPress={() => openLink(item.url)}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardUrl}>{item.url}</Text>
              {item.description ? <Text style={styles.cardDesc}>{item.description}</Text> : null}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => deleteItem(item.id)}
            >
              <Text style={styles.deleteButtonText}>삭제</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  textArea: {
    height: 60,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  aiButton: {
    backgroundColor: '#cccccc',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardUrl: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 2,
  },
  cardDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  deleteButton: {
    justifyContent: 'center',
    marginLeft: 10,
  },
  deleteButtonText: {
    color: '#FF3B30',
    fontWeight: 'bold',
  },
});
