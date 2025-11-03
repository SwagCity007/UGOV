/**
 * Bill Detail Screen
 * Detailed view of a specific bill
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BillDetailScreen = ({ route }) => {
  const { bill } = route.params;
  const [tracking, setTracking] = useState(false);

  const handleTrackBill = () => {
    setTracking(!tracking);
    // In a real app, this would save to local storage or backend
  };

  const handleOpenGovTrack = () => {
    if (bill.govtrack_url) {
      Linking.openURL(bill.govtrack_url);
    }
  };

  const handleOpenCongressGov = () => {
    if (bill.congressdotgov_url) {
      Linking.openURL(bill.congressdotgov_url);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.billNumber}>
          <Text style={styles.billNumberText}>{bill.number}</Text>
        </View>
        <Text style={styles.title}>{bill.title || bill.short_title}</Text>
      </View>

      {/* Track Button */}
      <TouchableOpacity
        style={[styles.trackButton, tracking && styles.trackingButton]}
        onPress={handleTrackBill}
      >
        <Ionicons
          name={tracking ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color="#fff"
        />
        <Text style={styles.trackButtonText}>
          {tracking ? 'Tracking' : 'Track This Bill'}
        </Text>
      </TouchableOpacity>

      {/* Bill Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Bill Information</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Sponsor:</Text>
          <Text style={styles.infoValue}>
            {bill.sponsor_name || bill.sponsor_title || 'Unknown'}
          </Text>
        </View>

        {bill.sponsor_state && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>State:</Text>
            <Text style={styles.infoValue}>{bill.sponsor_state}</Text>
          </View>
        )}

        {bill.sponsor_party && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Party:</Text>
            <Text style={styles.infoValue}>{bill.sponsor_party}</Text>
          </View>
        )}

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Introduced:</Text>
          <Text style={styles.infoValue}>{bill.introduced_date}</Text>
        </View>

        {bill.latest_major_action_date && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Last Action:</Text>
            <Text style={styles.infoValue}>{bill.latest_major_action_date}</Text>
          </View>
        )}
      </View>

      {/* Latest Action */}
      {bill.latest_major_action && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Latest Major Action</Text>
          <Text style={styles.actionText}>{bill.latest_major_action}</Text>
        </View>
      )}

      {/* Summary */}
      {bill.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text style={styles.summaryText}>{bill.summary}</Text>
        </View>
      )}

      {/* Committees */}
      {bill.committees && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Committees</Text>
          <Text style={styles.committeeText}>{bill.committees}</Text>
        </View>
      )}

      {/* External Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>More Information</Text>
        
        {bill.govtrack_url && (
          <TouchableOpacity
            style={styles.linkButton}
            onPress={handleOpenGovTrack}
          >
            <Ionicons name="link-outline" size={20} color="#1e40af" />
            <Text style={styles.linkText}>View on GovTrack</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>
        )}

        {bill.congressdotgov_url && (
          <TouchableOpacity
            style={styles.linkButton}
            onPress={handleOpenCongressGov}
          >
            <Ionicons name="link-outline" size={20} color="#1e40af" />
            <Text style={styles.linkText}>View on Congress.gov</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Cosponsors */}
      {bill.cosponsors !== undefined && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cosponsors</Text>
          <Text style={styles.infoValue}>
            {bill.cosponsors} {bill.cosponsors === 1 ? 'cosponsor' : 'cosponsors'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  billNumber: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  billNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e40af',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    lineHeight: 28,
  },
  trackButton: {
    backgroundColor: '#1e40af',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    padding: 16,
    borderRadius: 8,
  },
  trackingButton: {
    backgroundColor: '#10b981',
  },
  trackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    width: 120,
  },
  infoValue: {
    fontSize: 14,
    color: '#1e293b',
    flex: 1,
  },
  actionText: {
    fontSize: 14,
    color: '#1e293b',
    lineHeight: 20,
  },
  summaryText: {
    fontSize: 14,
    color: '#1e293b',
    lineHeight: 22,
  },
  committeeText: {
    fontSize: 14,
    color: '#1e293b',
    lineHeight: 20,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  linkText: {
    flex: 1,
    fontSize: 14,
    color: '#1e40af',
    marginLeft: 12,
  },
});

export default BillDetailScreen;
