/**
 * n8n Backend Service
 * Handles communication with n8n workflows for aggregated data
 */

import axios from 'axios';
import { API_CONFIG } from '../config/api';

class N8nBackendService {
  constructor() {
    this.baseUrl = API_CONFIG.N8N_BACKEND.BASE_URL;
    this.endpoints = API_CONFIG.N8N_BACKEND.ENDPOINTS;
    this.axios = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
    });
  }

  /**
   * Get aggregated representatives data
   * @param {Object} params - Query parameters
   * @returns {Promise} Representatives data
   */
  async getRepresentatives(params) {
    try {
      const response = await this.axios.post(
        this.endpoints.REPRESENTATIVES,
        params
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching representatives from n8n:', error);
      throw error;
    }
  }

  /**
   * Get bills data from n8n workflow
   * @param {Object} params - Query parameters
   * @returns {Promise} Bills data
   */
  async getBills(params) {
    try {
      const response = await this.axios.post(
        this.endpoints.BILLS,
        params
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching bills from n8n:', error);
      throw error;
    }
  }

  /**
   * Get votes data from n8n workflow
   * @param {Object} params - Query parameters
   * @returns {Promise} Votes data
   */
  async getVotes(params) {
    try {
      const response = await this.axios.post(
        this.endpoints.VOTES,
        params
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching votes from n8n:', error);
      throw error;
    }
  }

  /**
   * Get news feed from n8n workflow
   * @param {Object} params - Query parameters
   * @returns {Promise} News data
   */
  async getNews(params) {
    try {
      const response = await this.axios.post(
        this.endpoints.NEWS,
        params
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching news from n8n:', error);
      throw error;
    }
  }

  /**
   * Send contact message through n8n workflow
   * @param {Object} contactData - Contact information
   * @returns {Promise} Response
   */
  async sendContact(contactData) {
    try {
      const response = await this.axios.post(
        this.endpoints.CONTACT,
        contactData
      );
      return response.data;
    } catch (error) {
      console.error('Error sending contact through n8n:', error);
      throw error;
    }
  }

  /**
   * Health check for n8n backend
   * @returns {Promise<boolean>} Backend status
   */
  async healthCheck() {
    try {
      await this.axios.get('/healthz');
      return true;
    } catch (error) {
      console.warn('n8n backend health check failed:', error);
      return false;
    }
  }
}

export default new N8nBackendService();
