/**
 * ProPublica Congress API Service
 * Handles fetching bills, votes, and member information
 */

import axios from 'axios';
import { API_CONFIG } from '../config/api';

class ProPublicaApiService {
  constructor() {
    this.baseUrl = API_CONFIG.PROPUBLICA.BASE_URL;
    this.apiKey = API_CONFIG.PROPUBLICA.KEY;
    this.axios = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'X-API-Key': this.apiKey,
      },
    });
  }

  /**
   * Get recent bills
   * @param {number} congress - Congress number (e.g., 118)
   * @param {string} chamber - 'house' or 'senate'
   * @returns {Promise} Bills data
   */
  async getRecentBills(congress = 118, chamber = 'both') {
    try {
      const response = await this.axios.get(
        `/${congress}/${chamber}/bills/introduced.json`
      );
      return response.data.results?.[0]?.bills || [];
    } catch (error) {
      console.error('Error fetching recent bills:', error);
      throw error;
    }
  }

  /**
   * Get bill details
   * @param {number} congress - Congress number
   * @param {string} billId - Bill ID
   * @returns {Promise} Bill details
   */
  async getBillDetails(congress, billId) {
    try {
      const response = await this.axios.get(
        `/${congress}/bills/${billId}.json`
      );
      return response.data.results?.[0] || null;
    } catch (error) {
      console.error('Error fetching bill details:', error);
      throw error;
    }
  }

  /**
   * Get member details
   * @param {string} memberId - Member ID
   * @returns {Promise} Member details
   */
  async getMemberDetails(memberId) {
    try {
      const response = await this.axios.get(`/members/${memberId}.json`);
      return response.data.results?.[0] || null;
    } catch (error) {
      console.error('Error fetching member details:', error);
      throw error;
    }
  }

  /**
   * Get recent votes
   * @param {number} congress - Congress number
   * @param {string} chamber - 'house' or 'senate'
   * @returns {Promise} Votes data
   */
  async getRecentVotes(congress = 118, chamber = 'house') {
    try {
      const response = await this.axios.get(
        `/${congress}/${chamber}/votes/recent.json`
      );
      return response.data.results?.votes || [];
    } catch (error) {
      console.error('Error fetching recent votes:', error);
      throw error;
    }
  }

  /**
   * Get member votes
   * @param {string} memberId - Member ID
   * @returns {Promise} Member votes
   */
  async getMemberVotes(memberId) {
    try {
      const response = await this.axios.get(
        `/members/${memberId}/votes.json`
      );
      return response.data.results?.[0]?.votes || [];
    } catch (error) {
      console.error('Error fetching member votes:', error);
      throw error;
    }
  }

  /**
   * Search members by state
   * @param {string} chamber - 'house' or 'senate'
   * @param {string} state - State abbreviation
   * @returns {Promise} Members data
   */
  async getMembersByState(chamber, state) {
    try {
      const congress = 118;
      const response = await this.axios.get(
        `/${congress}/${chamber}/members.json`
      );
      const members = response.data.results?.[0]?.members || [];
      return members.filter(member => member.state === state);
    } catch (error) {
      console.error('Error fetching members by state:', error);
      throw error;
    }
  }
}

export default new ProPublicaApiService();
