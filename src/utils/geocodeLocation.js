import axios from 'axios';
import {HERE_API_KEY} from '@env';

const hereApiKey = HERE_API_KEY || '';

export const geocodeLocation = async location => {
  try {
    if (!hereApiKey) {
      throw new Error('HERE API key is not configured');
    }

    const response = await axios.get(
      `https://geocode.search.hereapi.com/v1/geocode?q=${encodeURIComponent(
        location,
      )}&apiKey=${hereApiKey}`,
    );
    const data = response.data;
    if (data.items && data.items.length > 0) {
      return {
        latitude: data.items[0].position.lat,
        longitude: data.items[0].position.lng,
      };
    } else {
      throw new Error('Location not found');
    }
  } catch (error) {
    console.error('Error geocoding location:', error);
    throw error;
  }
};
