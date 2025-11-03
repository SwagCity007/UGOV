/**
 * Card Component
 * Reusable card container
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

const Card = ({ 
  children, 
  onPress, 
  style,
  touchable = true 
}) => {
  const CardContainer = touchable && onPress ? TouchableOpacity : View;
  
  return (
    <CardContainer 
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {children}
    </CardContainer>
  );
};

const styles = StyleSheet.create({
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
});

export default Card;
