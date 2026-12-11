import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ScrollView, Linking, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { gemmaService } from './src/services/GemmaService';

const STORAGE_KEY = '@later_view_data';

export default function App() {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);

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

  const addItem = (itemTitle) => {
    const targetTitle = itemTitle || title;
    if (!targetTitle || !url) {
      Alert.alert('안내', 'url이나 제목을 입력/선택 하세요.');
      return;
    }
    const newItem = {
      id: Date.now().toString(),
      title: targetTitle,
      url,
      description,
    };
    const newItems = [newItem, ...items];
    saveData(newItems);
    setTitle('');
    setUrl('');
    setDescription('');
    setSuggestions([]);
    setSelectedSuggestion(null);
  };

    const recommendTitle = async () => {
      if (aiLoading) {
        return;
      }
      if (!url || url.trim() === '') {
        Alert.alert('오류', 'URL을 입력해 주세요.');
        return;
      }

      setSuggestions([]);
      setSelectedSuggestion(null);
      setAiLoading(true);
      try {
        try {
          const suggested = await gemmaService.recommendTitle(url, description);
          let parsedSuggestions = [];
          try {
            // Try parsing as JSON array first
            const jsonMatch = suggested.match(/\[.*\]/s);
            if (jsonMatch) {
              parsedSuggestions = JSON.parse(jsonMatch[0]);
            } else {
              throw new Error('Not a JSON array');
            }
          } catch (e) {
            // Fallback: parse numbered or bulleted list
            const lines = suggested.split(/\n|(?:\d+\.|\*|-)\s+/);
            parsedSuggestions = lines
              .map(line => line.trim())
              .filter(line => line.length > 0 && !/^\d+$/.test(line));
          }

          // Post-process: unique, max 60 chars, max 5 items
          const cleanSuggestions = Array.from(new Set(parsedSuggestions))
            .map(s => String(s).trim()).filter(s => s.length <= 60)
            .filter(s => s.length > 0)
            .slice(0, 5);

          if (cleanSuggestions.length === 0) {
            throw new Error('No valid suggestions found');
          }

          setSuggestions(cleanSuggestions);
          setSelectedSuggestion(null);
        } catch (e) {
          throw e;
        }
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

      <ScrollView style={styles.formScroll} keyboardShouldPersistTaps="handled">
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
          placeholder="설명칸(제목이나 본문을 넣으세요.)"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <TouchableOpacity style={styles.addButton} onPress={() => addItem()}>
          <Text style={styles.buttonText}>저장하기</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.addButton, styles.aiButton, aiLoading && { opacity: 0.6 }]} onPress={recommendTitle} disabled={aiLoading}>
          <Text style={styles.buttonText}>{aiLoading ? '추천 중...' : 'AI 제목 추천'}</Text>
        </TouchableOpacity>
        {suggestions.length > 0 && (
          <View style={styles.suggestionContainer}>
            {suggestions.map((s, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.suggestionCard,
                  selectedSuggestion === index && styles.selectedSuggestionCard
                ]}
                onPress={() => setSelectedSuggestion(index)} accessibilityRole="radio" accessibilityState={{ checked: selectedSuggestion === index }}
              >
                <View style={styles.radioContainer}>
                  <View style={[
                    styles.radioOuter,
                    selectedSuggestion === index && styles.radioOuterSelected
                  ]}>
                    {selectedSuggestion === index && <View style={styles.radioInner} />}
                  </View>
                </View>
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.addButton, { marginTop: 10, backgroundColor: '#34C759' }]}
              onPress={() => addItem(suggestions[selectedSuggestion])}
              disabled={selectedSuggestion === null}
            >
              <Text style={styles.buttonText}>선택한 제목 저장</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      </ScrollView>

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
  formScroll: {
    flexGrow: 0,
    maxHeight: '70%',
  },
  suggestionContainer: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  selectedSuggestionCard: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196f3',
  },
  radioContainer: {
    marginRight: 10,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: '#2196f3',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2196f3',
  },
  suggestionText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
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
