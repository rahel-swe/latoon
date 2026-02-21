import { create } from 'zustand';

export type Coordinates = [longitude: number, latitude: number];

type LocationState = {
  userCoordinates?: Coordinates;
  setLocation: (coords: Coordinates) => void;
  clearCoordinates: () => void;
};

export const useLocationStore = create<LocationState>((set) => ({
  userCoordinates: undefined,
  setLocation: (coords) => set({ userCoordinates: coords }),
  clearCoordinates: () => set({ userCoordinates: undefined }),
}));
