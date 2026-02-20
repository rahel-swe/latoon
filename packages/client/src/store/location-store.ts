import { create } from 'zustand';

export type Coordinates = [longitude: number, latitude: number];

type LocationState = {
  userCoordinates: Coordinates | null;
  setLocation: (coords: Coordinates) => void;
  removeLocation: () => void;
};

export const useLocationStore = create<LocationState>((set) => ({
  userCoordinates: null,
  setLocation: (coords) => set({ userCoordinates: coords }),
  removeLocation: () => set({ userCoordinates: null }),
}));
