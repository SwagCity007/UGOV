/**
 * App Context
 * Global state management using Context API
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import * as Location from 'expo-location';

// Initial state
const initialState = {
  user: {
    location: null,
    address: null,
  },
  representatives: [],
  bills: [],
  votes: [],
  news: [],
  selectedRepresentative: null,
  selectedBill: null,
  loading: {
    representatives: false,
    bills: false,
    votes: false,
    news: false,
  },
  error: null,
};

// Action types
export const ActionTypes = {
  SET_USER_LOCATION: 'SET_USER_LOCATION',
  SET_USER_ADDRESS: 'SET_USER_ADDRESS',
  SET_REPRESENTATIVES: 'SET_REPRESENTATIVES',
  SET_BILLS: 'SET_BILLS',
  SET_VOTES: 'SET_VOTES',
  SET_NEWS: 'SET_NEWS',
  SET_SELECTED_REPRESENTATIVE: 'SET_SELECTED_REPRESENTATIVE',
  SET_SELECTED_BILL: 'SET_SELECTED_BILL',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_USER_LOCATION:
      return {
        ...state,
        user: {
          ...state.user,
          location: action.payload,
        },
      };
    
    case ActionTypes.SET_USER_ADDRESS:
      return {
        ...state,
        user: {
          ...state.user,
          address: action.payload,
        },
      };
    
    case ActionTypes.SET_REPRESENTATIVES:
      return {
        ...state,
        representatives: action.payload,
        loading: {
          ...state.loading,
          representatives: false,
        },
      };
    
    case ActionTypes.SET_BILLS:
      return {
        ...state,
        bills: action.payload,
        loading: {
          ...state.loading,
          bills: false,
        },
      };
    
    case ActionTypes.SET_VOTES:
      return {
        ...state,
        votes: action.payload,
        loading: {
          ...state.loading,
          votes: false,
        },
      };
    
    case ActionTypes.SET_NEWS:
      return {
        ...state,
        news: action.payload,
        loading: {
          ...state.loading,
          news: false,
        },
      };
    
    case ActionTypes.SET_SELECTED_REPRESENTATIVE:
      return {
        ...state,
        selectedRepresentative: action.payload,
      };
    
    case ActionTypes.SET_SELECTED_BILL:
      return {
        ...state,
        selectedBill: action.payload,
      };
    
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        loading: {
          ...state.loading,
          [action.payload.key]: action.payload.value,
        },
      };
    
    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    
    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
    
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Request location permissions on mount
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const location = await Location.getCurrentPositionAsync({});
          dispatch({
            type: ActionTypes.SET_USER_LOCATION,
            payload: {
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            },
          });
        }
      } catch (error) {
        console.error('Error getting location:', error);
      }
    })();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export default AppContext;
