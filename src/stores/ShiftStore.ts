import { makeAutoObservable, runInAction } from 'mobx';
import { Shift, Location } from '../types/shift';
import { ApiService } from '../services/api';
import { GeolocationService } from '../services/geolocation';

export class ShiftStore {
  shifts: Shift[] = [];
  selectedShift: Shift | null = null;
  loading: boolean = false;
  error: string | null = null;
  userLocation: Location | null = null;
  locationPermissionGranted: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  async initializeLocation() {
    try {
      this.setLoading(true);
      this.setError(null);

      const location = await GeolocationService.getLocationWithPermission();
      
      runInAction(() => {
        this.userLocation = location;
        this.locationPermissionGranted = true;
      });

      await this.fetchShifts();
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Failed to get location';
        this.locationPermissionGranted = false;
      });
    } finally {
      runInAction(() => {
        this.loading = false;
      });
    }
  }

  async fetchShifts() {
    if (!this.userLocation) {
      this.setError('Location not available');
      return;
    }

    try {
      this.setLoading(true);
      this.setError(null);

      const response = await ApiService.fetchShifts(this.userLocation);
      
      runInAction(() => {
        this.shifts = response.data;
      });
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Failed to fetch shifts';
      });
    } finally {
      runInAction(() => {
        this.loading = false;
      });
    }
  }

  setSelectedShift(shift: Shift | null) {
    this.selectedShift = shift;
  }

  private setLoading(loading: boolean) {
    this.loading = loading;
  }

  private setError(error: string | null) {
    this.error = error;
  }

  get hasShifts() {
    return this.shifts.length > 0;
  }

  get isInitialized() {
    return this.locationPermissionGranted && this.userLocation !== null;
  }
}
