/**
 * Map Screen
 * Interactive map showing representatives by location using React Native Maps
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { useApp, ActionTypes } from '../context/AppContext';
import googleCivicApi from '../services/googleCivicApi';

const MapScreen = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (state.user.location) {
      setRegion({
        latitude: state.user.location.latitude,
        longitude: state.user.location.longitude,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5,
      });
      fetchRepresentatives();
    }
  }, [state.user.location]);

  const fetchRepresentatives = async () => {
    if (!state.user.location) {
      setLoading(false);
      return;
    }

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
      Alert.alert('Error', 'Failed to fetch representatives');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkerPress = (representative) => {
    dispatch({
      type: ActionTypes.SET_SELECTED_REPRESENTATIVE,
      payload: representative,
    });
    navigation.navigate('RepresentativeDetail', { representative });
  };

  if (loading || !region) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {state.user.location && (
          <Marker
            coordinate={{
              latitude: state.user.location.latitude,
              longitude: state.user.location.longitude,
            }}
            title="Your Location"
            pinColor="blue"
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default MapScreen;
