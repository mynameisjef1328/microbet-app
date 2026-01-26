import { createContext, useContext } from 'react';

interface AppContextType {
  deviceId: string;
  selectedState: string;
  zipCode: string;
  updateLocation: (state: string, zip: string) => void;
}

export const AppContext = createContext<AppContextType>({
  deviceId: '',
  selectedState: '',
  zipCode: '',
  updateLocation: () => {},
});

export const useAppContext = () => useContext(AppContext);
