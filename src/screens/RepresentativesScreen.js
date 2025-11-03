/**
 * Representatives Screen
 * List view of all representatives
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useApp, ActionTypes } from '../context/AppContext';
import googleCivicApi from '../services/googleCivicApi';

const RepresentativesScreen = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    if (state.user.location && state.representatives.length === 0) {
      fetchRepresentatives();
    }
  }, [state.user.location]);

  const fetchRepresentatives = async () => {
    if (!state.user.location) return;

    try {
      dispatch({
        type: ActionTypes.SET_LOADING,
        payload: { key: 'representatives', value: true },
      });

      const representatives = await googleCivicApi.getRepresentativesByCoordinates(
        state.user.location.latitude,
        state.user.location.longitude
      );

      dispatch({
        type: ActionTypes.SET_REPRESENTATIVES,
        payload: representatives,
      });
    } catch (error) {
      console.error('Error fetching representatives:', error);
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to fetch representatives',
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRepresentatives();
    setRefreshing(false);
  };

  const renderRepresentativeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('RepresentativeDetail', { representative: item })}
    >
      <View style={styles.cardContent}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.office}>{item.office}</Text>
        <Text style={styles.party}>{item.party}</Text>
      </View>
      <View style={styles.chevron}>
        <Text style={styles.chevronText}>›</Text>
      </View>
    </TouchableOpacity>
  );

  if (state.loading.representatives && state.representatives.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Loading representatives...</Text>
      </View>
    );
  }

  if (!state.user.location) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Location permission is required to view your representatives
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={state.representatives}
        renderItem={renderRepresentativeItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No representatives found</Text>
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
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  office: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  party: {
    fontSize: 14,
    color: '#1e40af',
    fontWeight: '600',
  },
  chevron: {
    marginLeft: 8,
  },
  chevronText: {
    fontSize: 24,
    color: '#94a3b8',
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
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
});

export default RepresentativesScreen;
