
import React, { createContext, useState } from "react";

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [destination, setDestination] = useState(null);

  return (
    <LocationContext.Provider value={{ userLocation, setUserLocation, destination, setDestination }}>
      {children}
    </LocationContext.Provider>
  );
};

export default LocationContext;