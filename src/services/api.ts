import { ShiftsResponse, Location } from '../types/shift';

const BASE_URL = 'https://mobile.handswork.pro/api';

export class ApiService {
  static async fetchShifts(location: Location): Promise<ShiftsResponse> {
    try {
      const url = `${BASE_URL}/shifts/map-list-unauthorized?latitude=${location.latitude}&longitude=${location.longitude}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ShiftsResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching shifts:', error);
      throw error;
    }
  }
}
