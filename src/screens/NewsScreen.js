/**
 * News Screen
 * News feed related to government and civic engagement
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Linking,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp, ActionTypes } from '../context/AppContext';
import n8nBackend from '../services/n8nBackend';

const NewsScreen = () => {
  const { state, dispatch } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (state.news.length === 0) {
      fetchNews();
    }
  }, []);

  const fetchNews = async () => {
    try {
      dispatch({
        type: ActionTypes.SET_LOADING,
        payload: { key: 'news', value: true },
      });

      // In a real implementation, this would fetch from n8n backend
      // For now, using mock data
      const mockNews = [
        {
          id: '1',
          title: 'Congress Passes Infrastructure Bill',
          source: 'Congressional News',
          date: '2024-11-02',
          summary: 'The House and Senate have approved a comprehensive infrastructure package...',
          url: 'https://example.com/news/1',
          imageUrl: null,
        },
        {
          id: '2',
          title: 'New Legislative Session Begins',
          source: 'Government Updates',
          date: '2024-11-01',
          summary: 'The 118th Congress has convened for its new legislative session...',
          url: 'https://example.com/news/2',
          imageUrl: null,
        },
        {
          id: '3',
          title: 'Budget Proposal Under Review',
          source: 'Policy News',
          date: '2024-10-31',
          summary: 'Congressional committees are reviewing the administration\'s budget proposal...',
          url: 'https://example.com/news/3',
          imageUrl: null,
        },
      ];

      dispatch({
        type: ActionTypes.SET_NEWS,
        payload: mockNews,
      });
    } catch (error) {
      console.error('Error fetching news:', error);
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to fetch news',
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNews();
    setRefreshing(false);
  };

  const handleNewsPress = (newsItem) => {
    if (newsItem.url) {
      Linking.openURL(newsItem.url);
    }
  };

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleNewsPress(item)}
    >
      {item.imageUrl && (
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.newsImage}
          resizeMode="cover"
        />
      )}
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.summary} numberOfLines={3}>
          {item.summary}
        </Text>
        <View style={styles.metadata}>
          <Text style={styles.source}>{item.source}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      </View>
      <View style={styles.chevron}>
        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );

  if (state.loading.news && state.news.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={state.news}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="newspaper-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyText}>No news available</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    lineHeight: 24,
  },
  summary: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 12,
  },
  metadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#94a3b8',
  },
  chevron: {
    position: 'absolute',
    right: 16,
    top: '50%',
    marginTop: -10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#64748b',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 12,
  },
});

export default NewsScreen;
