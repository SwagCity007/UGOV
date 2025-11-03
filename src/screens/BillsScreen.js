/**
 * Bills Screen
 * Policy tracker and bill monitoring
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
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp, ActionTypes } from '../context/AppContext';
import propublicaApi from '../services/propublicaApi';

const BillsScreen = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBills, setFilteredBills] = useState([]);

  useEffect(() => {
    if (state.bills.length === 0) {
      fetchBills();
    }
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = state.bills.filter(bill =>
        bill.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bill.number?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBills(filtered);
    } else {
      setFilteredBills(state.bills);
    }
  }, [searchQuery, state.bills]);

  const fetchBills = async () => {
    try {
      dispatch({
        type: ActionTypes.SET_LOADING,
        payload: { key: 'bills', value: true },
      });

      const bills = await propublicaApi.getRecentBills(118, 'both');
      
      dispatch({
        type: ActionTypes.SET_BILLS,
        payload: bills,
      });
    } catch (error) {
      console.error('Error fetching bills:', error);
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to fetch bills',
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBills();
    setRefreshing(false);
  };

  const renderBillItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('BillDetail', { bill: item })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.billNumber}>
          <Text style={styles.billNumberText}>{item.number}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.latest_major_action_date}</Text>
        </View>
      </View>
      <Text style={styles.billTitle} numberOfLines={2}>
        {item.title || item.short_title || 'No title available'}
      </Text>
      <View style={styles.billMeta}>
        <Text style={styles.sponsor}>
          Sponsor: {item.sponsor_name || item.sponsor_title || 'Unknown'}
        </Text>
      </View>
      <View style={styles.chevron}>
        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
      </View>
    </TouchableOpacity>
  );

  if (state.loading.bills && state.bills.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Loading bills...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#64748b" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search bills..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#64748b" />
          </TouchableOpacity>
        )}
      </View>
      
      <FlatList
        data={filteredBills}
        renderItem={renderBillItem}
        keyExtractor={(item, index) => item.bill_id || item.number || index.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyText}>No bills found</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1e293b',
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  billNumber: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  billNumberText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e40af',
  },
  statusBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#64748b',
  },
  billTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
    lineHeight: 22,
  },
  billMeta: {
    marginBottom: 4,
  },
  sponsor: {
    fontSize: 14,
    color: '#64748b',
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

export default BillsScreen;
