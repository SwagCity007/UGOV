/**
 * Congress.gov API Service
 * Handles fetching detailed bill information and legislative data
 */

import axios from 'axios';
import { API_CONFIG } from '../config/api';

class CongressApiService {
  constructor() {
    this.baseUrl = API_CONFIG.CONGRESS_GOV.BASE_URL;
    this.apiKey = API_CONFIG.CONGRESS_GOV.KEY;
    this.axios = axios.create({
      baseURL: this.baseUrl,
      params: {
        api_key: this.apiKey,
      },
    });
  }

  /**
   * Get list of bills
   * @param {number} congress - Congress number
   * @param {string} billType - Bill type (hr, s, hjres, sjres, etc.)
   * @returns {Promise} Bills list
   */
  async getBills(congress = 118, billType = null) {
    try {
      const endpoint = billType 
        ? `/bill/${congress}/${billType}`
        : `/bill/${congress}`;
      
      const response = await this.axios.get(endpoint);
      return response.data.bills || [];
    } catch (error) {
      console.error('Error fetching bills:', error);
      throw error;
    }
  }

  /**
   * Get bill details
   * @param {number} congress - Congress number
   * @param {string} billType - Bill type
   * @param {number} billNumber - Bill number
   * @returns {Promise} Bill details
   */
  async getBillDetails(congress, billType, billNumber) {
    try {
      const response = await this.axios.get(
        `/bill/${congress}/${billType}/${billNumber}`
      );
      return response.data.bill || null;
    } catch (error) {
      console.error('Error fetching bill details:', error);
      throw error;
    }
  }

  /**
   * Get bill actions
   * @param {number} congress - Congress number
   * @param {string} billType - Bill type
   * @param {number} billNumber - Bill number
   * @returns {Promise} Bill actions
   */
  async getBillActions(congress, billType, billNumber) {
    try {
      const response = await this.axios.get(
        `/bill/${congress}/${billType}/${billNumber}/actions`
      );
      return response.data.actions || [];
    } catch (error) {
      console.error('Error fetching bill actions:', error);
      throw error;
    }
  }

  /**
   * Get bill amendments
   * @param {number} congress - Congress number
   * @param {string} billType - Bill type
   * @param {number} billNumber - Bill number
   * @returns {Promise} Bill amendments
   */
  async getBillAmendments(congress, billType, billNumber) {
    try {
      const response = await this.axios.get(
        `/bill/${congress}/${billType}/${billNumber}/amendments`
      );
      return response.data.amendments || [];
    } catch (error) {
      console.error('Error fetching bill amendments:', error);
      throw error;
    }
  }

  /**
   * Get member information
   * @param {string} bioguideId - Member's bioguide ID
   * @returns {Promise} Member information
   */
  async getMember(bioguideId) {
    try {
      const response = await this.axios.get(`/member/${bioguideId}`);
      return response.data.member || null;
    } catch (error) {
      console.error('Error fetching member:', error);
      throw error;
    }
  }

  /**
   * Search bills by keyword
   * @param {string} query - Search query
   * @returns {Promise} Search results
   */
  async searchBills(query) {
    try {
      const response = await this.axios.get('/bill', {
        params: {
          query,
        },
      });
      return response.data.bills || [];
    } catch (error) {
      console.error('Error searching bills:', error);
      throw error;
    }
  }
}

export default new CongressApiService();
