/**
 * Representative Detail Screen
 * Shows detailed information about a representative with one-tap communication
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RepresentativeDetailScreen = ({ route }) => {
  const { representative } = route.params;

  const handleCall = (phoneNumber) => {
    if (phoneNumber) {
      Linking.openURL(`tel:${phoneNumber}`);
    }
  };

  const handleEmail = (email) => {
    if (email) {
      Linking.openURL(`mailto:${email}`);
    }
  };

  const handleWebsite = (url) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  const handleSocialMedia = (channel) => {
    let url = '';
    switch (channel.type) {
      case 'Facebook':
        url = `https://facebook.com/${channel.id}`;
        break;
      case 'Twitter':
        url = `https://twitter.com/${channel.id}`;
        break;
      case 'YouTube':
        url = `https://youtube.com/${channel.id}`;
        break;
      default:
        return;
    }
    Linking.openURL(url);
  };

  const renderContactButton = (icon, label, onPress, color) => (
    <TouchableOpacity
      style={[styles.contactButton, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={24} color="#fff" />
      <Text style={styles.contactButtonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{representative.name}</Text>
        <Text style={styles.office}>{representative.office}</Text>
        <Text style={styles.party}>{representative.party}</Text>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        {/* One-tap communication buttons */}
        <View style={styles.contactButtons}>
          {representative.phones && representative.phones.length > 0 && (
            renderContactButton(
              'call',
              'Call',
              () => handleCall(representative.phones[0]),
              '#10b981'
            )
          )}
          
          {representative.emails && representative.emails.length > 0 && (
            renderContactButton(
              'mail',
              'Email',
              () => handleEmail(representative.emails[0]),
              '#3b82f6'
            )
          )}
          
          {representative.urls && representative.urls.length > 0 && (
            renderContactButton(
              'globe',
              'Website',
              () => handleWebsite(representative.urls[0]),
              '#8b5cf6'
            )
          )}
        </View>

        {/* Phone numbers */}
        {representative.phones && representative.phones.map((phone, index) => (
          <View key={index} style={styles.contactItem}>
            <Ionicons name="call-outline" size={20} color="#64748b" />
            <Text style={styles.contactText}>{phone}</Text>
          </View>
        ))}

        {/* Email addresses */}
        {representative.emails && representative.emails.map((email, index) => (
          <View key={index} style={styles.contactItem}>
            <Ionicons name="mail-outline" size={20} color="#64748b" />
            <Text style={styles.contactText}>{email}</Text>
          </View>
        ))}

        {/* Website URLs */}
        {representative.urls && representative.urls.map((url, index) => (
          <View key={index} style={styles.contactItem}>
            <Ionicons name="globe-outline" size={20} color="#64748b" />
            <Text style={styles.contactText} numberOfLines={1}>{url}</Text>
          </View>
        ))}

        {/* Address */}
        {representative.address && (
          <View style={styles.contactItem}>
            <Ionicons name="location-outline" size={20} color="#64748b" />
            <View style={styles.addressContainer}>
              <Text style={styles.contactText}>
                {representative.address.line1}
              </Text>
              {representative.address.line2 && (
                <Text style={styles.contactText}>
                  {representative.address.line2}
                </Text>
              )}
              <Text style={styles.contactText}>
                {representative.address.city}, {representative.address.state} {representative.address.zip}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Social Media */}
      {representative.channels && representative.channels.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Social Media</Text>
          <View style={styles.socialMediaContainer}>
            {representative.channels.map((channel, index) => (
              <TouchableOpacity
                key={index}
                style={styles.socialButton}
                onPress={() => handleSocialMedia(channel)}
              >
                <Ionicons 
                  name={
                    channel.type === 'Facebook' ? 'logo-facebook' :
                    channel.type === 'Twitter' ? 'logo-twitter' :
                    channel.type === 'YouTube' ? 'logo-youtube' :
                    'logo-instagram'
                  }
                  size={32}
                  color="#1e40af"
                />
                <Text style={styles.socialText}>{channel.type}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Additional Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Information</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Level:</Text>
          <Text style={styles.infoValue}>{representative.level}</Text>
        </View>
        {representative.roles && representative.roles.length > 0 && (
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Roles:</Text>
            <Text style={styles.infoValue}>{representative.roles.join(', ')}</Text>
          </View>
        )}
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
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  office: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 4,
  },
  party: {
    fontSize: 16,
    color: '#1e40af',
    fontWeight: '600',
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
  contactButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  contactButton: {
    flex: 1,
    marginHorizontal: 4,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: '#1e293b',
    marginLeft: 12,
    flex: 1,
  },
  addressContainer: {
    marginLeft: 12,
    flex: 1,
  },
  socialMediaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  socialButton: {
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 12,
  },
  socialText: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    color: '#1e293b',
    flex: 1,
  },
});

export default RepresentativeDetailScreen;
