/**
 * Helper utility functions
 */

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  
  return phone;
};

/**
 * Format date for display
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  
  return date.toLocaleDateString('en-US', options);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  
  return text.substring(0, maxLength) + '...';
};

/**
 * Get party color
 * @param {string} party - Party name
 * @returns {string} Color hex code
 */
export const getPartyColor = (party) => {
  if (!party) return '#64748b';
  
  const partyLower = party.toLowerCase();
  
  if (partyLower.includes('democrat') || partyLower.includes('democratic')) {
    return '#2563eb';
  } else if (partyLower.includes('republican')) {
    return '#dc2626';
  } else if (partyLower.includes('independent')) {
    return '#7c3aed';
  }
  
  return '#64748b';
};

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Get initials from name
 * @param {string} name - Full name
 * @returns {string} Initials
 */
export const getInitials = (name) => {
  if (!name) return '';
  
  const parts = name.trim().split(' ');
  const initials = parts
    .map(part => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
  
  return initials;
};

export default {
  formatPhoneNumber,
  formatDate,
  truncateText,
  getPartyColor,
  isValidEmail,
  getInitials,
};
