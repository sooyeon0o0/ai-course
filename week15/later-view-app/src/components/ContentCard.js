/**
 * @file src/components/ContentCard.js
 * @description 목록에 표시될 콘텐츠 카드 컴포넌트 (React Native 버전)
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ContentCard = ({ item, onDelete, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(item.url)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={(e) => { 
          // React Native에서는 event.stopPropagation() 대신 다른 방식을 쓰지만, 
            // 여기서는 부모의 onPress(링크 열기)가 실행되지 않도록 
            // 삭제 버튼을 별도로 분리하여 설계합니다.
          onDelete(item.id); 
        }}
      >
        <Text style={styles.deleteButtonText}>삭제</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 3, // Android 그림자
    shadowColor: '#000', // iOS 그림자
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center'
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  date: {
    fontSize: 12,
    color: '#999'
  },
  deleteButton: {
    marginLeft: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#ff4d4f',
    borderRadius: 4
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14
  }
});

export default ContentCard;
