/**
 * Google Civic Information API Service
 * Handles fetching representative data by address/location
 */

import axios from 'axios';
import { API_CONFIG } from '../config/api';

class GoogleCivicApiService {
  constructor() {
    this.baseUrl = API_CONFIG.GOOGLE_CIVIC_API.BASE_URL;
    this.apiKey = API_CONFIG.GOOGLE_CIVIC_API.KEY;
  }

  /**
   * Get representatives by address
   * @param {string} address - The address to query
   * @returns {Promise} Representatives data
   */
  async getRepresentativesByAddress(address) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/representatives`,
        {
          params: {
            address,
            key: this.apiKey,
            levels: 'country,administrativeArea1,administrativeArea2,locality',
            roles: 'legislatorUpperBody,legislatorLowerBody,headOfGovernment',
          },
        }
      );
      return this.formatRepresentatives(response.data);
    } catch (error) {
      console.error('Error fetching representatives:', error);
      throw error;
    }
  }

  /**
   * Get representatives by coordinates
   * @param {number} latitude
   * @param {number} longitude
   * @returns {Promise} Representatives data
   */
  async getRepresentativesByCoordinates(latitude, longitude) {
    const address = `${latitude},${longitude}`;
    return this.getRepresentativesByAddress(address);
  }

  /**
   * Get voter information
   * @param {string} address - The address to query
   * @returns {Promise} Voter information data
   */
  async getVoterInfo(address) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/voterinfo`,
        {
          params: {
            address,
            key: this.apiKey,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching voter info:', error);
      throw error;
    }
  }

  /**
   * Format representatives data for app consumption
   */
  formatRepresentatives(data) {
    const representatives = [];
    
    if (!data.offices || !data.officials) {
      return representatives;
    }

    data.offices.forEach(office => {
      office.officialIndices.forEach(index => {
        const official = data.officials[index];
        representatives.push({
          id: `${office.name}-${index}`,
          name: official.name,
          office: office.name,
          party: official.party || 'Unknown',
          phones: official.phones || [],
          urls: official.urls || [],
          emails: official.emails || [],
          photoUrl: official.photoUrl || null,
          address: official.address?.[0] || null,
          channels: official.channels || [],
          level: office.levels?.[0] || 'unknown',
          roles: office.roles || [],
        });
      });
    });

    return representatives;
  }
}

export default new GoogleCivicApiService();
