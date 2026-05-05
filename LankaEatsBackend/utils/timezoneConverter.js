/**
 * Convert UTC time to Sri Lankan time (UTC+5:30)
 * @param {Date} utcDate - UTC date from MongoDB
 * @returns {Date} - Date adjusted to Sri Lankan timezone
 */
const convertToSriLankanTime = (utcDate) => {
  if (!utcDate) return null;
  
  // Sri Lanka timezone offset: UTC+5:30
  const SRI_LANKA_OFFSET = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
  
  // Create a new date with UTC time adjusted to SL timezone
  const sriLankanTime = new Date(utcDate.getTime() + SRI_LANKA_OFFSET);
  return sriLankanTime;
};

/**
 * Convert document timestamps to Sri Lankan time
 * @param {Object} doc - MongoDB document
 * @returns {Object} - Document with converted timestamps
 */
const convertDocumentTimestamps = (doc) => {
  if (!doc) return doc;
  
  const converted = doc.toObject ? doc.toObject() : { ...doc };
  
  if (converted.createdAt) {
    converted.createdAt = convertToSriLankanTime(converted.createdAt);
  }
  
  if (converted.updatedAt) {
    converted.updatedAt = convertToSriLankanTime(converted.updatedAt);
  }
  
  return converted;
};

module.exports = {
  convertToSriLankanTime,
  convertDocumentTimestamps,
};
