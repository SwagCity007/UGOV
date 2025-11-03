/**
 * Profile Screen
 * User profile and settings
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import * as Location from 'expo-location';

const ProfileScreen = () => {
  const { state } = useApp();

  const handleUpdateLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        Alert.alert('Success', 'Location permissions granted');
      } else {
        Alert.alert('Error', 'Location permissions denied');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update location permissions');
    }
  };

  const renderMenuItem = (icon, title, onPress, subtitle = null) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <Ionicons name={icon} size={24} color="#1e40af" />
        <View style={styles.menuItemText}>
          <Text style={styles.menuItemTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* User Info Section */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={48} color="#fff" />
        </View>
        <Text style={styles.userName}>Civic Engagement User</Text>
        {state.user.location && (
          <Text style={styles.userLocation}>
            {state.user.location.latitude.toFixed(4)}, {state.user.location.longitude.toFixed(4)}
          </Text>
        )}
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        
        {renderMenuItem(
          'location',
          'Location Services',
          handleUpdateLocation,
          state.user.location ? 'Enabled' : 'Disabled'
        )}
        
        {renderMenuItem(
          'notifications',
          'Notifications',
          () => Alert.alert('Coming Soon', 'Notification settings will be available soon'),
          'Stay updated on bills and representatives'
        )}
        
        {renderMenuItem(
          'bookmark',
          'Tracked Bills',
          () => Alert.alert('Coming Soon', 'Bill tracking will be available soon'),
          'View your tracked bills'
        )}
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        {renderMenuItem(
          'information-circle',
          'About UGOV',
          () => Alert.alert(
            'About UGOV',
            'A mobile-first civic engagement platform providing real-time representative tracking, policy monitoring, and direct constituent communication tools.'
          )
        )}
        
        {renderMenuItem(
          'document-text',
          'Privacy Policy',
          () => Alert.alert('Privacy Policy', 'Your privacy is important to us.')
        )}
        
        {renderMenuItem(
          'shield-checkmark',
          'Terms of Service',
          () => Alert.alert('Terms of Service', 'Please read our terms carefully.')
        )}
      </View>

      {/* API Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Sources</Text>
        <Text style={styles.dataSourceText}>
          • Google Civic Information API{'\n'}
          • ProPublica Congress API{'\n'}
          • Congress.gov API{'\n'}
          • n8n Backend Integration
        </Text>
      </View>

      {/* Version Info */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1e40af',
    padding: 32,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userLocation: {
    fontSize: 14,
    color: '#dbeafe',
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
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemText: {
    marginLeft: 16,
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: '#64748b',
  },
  dataSourceText: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 22,
  },
  versionContainer: {
    alignItems: 'center',
    padding: 32,
  },
  versionText: {
    fontSize: 12,
    color: '#94a3b8',
  },
});

export default ProfileScreen;
