

import React, { useContext, useEffect, useState } from "react";
import { View, Button, Alert } from "react-native";
import { Linking } from "react-native";
import tw from "twrnc";
import LocationContext from "./LocationContext";

const MapScreen = () => {
  const { userLocation, destination } = useContext(LocationContext);
  const [mapUrl, setMapUrl] = useState(null);
  console.log(userLocation, destination);

  useEffect(() => {
    if (userLocation && destination) {
      const url = `https://www.google.com/maps/dir/${destination.latitude},${destination.longitude}/${userLocation.latitude},${userLocation.longitude}`;
      setMapUrl(url);
      console.log("Updated Map URL:", url);
    }
  }, [userLocation, destination]);

  const openGoogleMaps = () => {
    if (mapUrl) {
      console.log("Opening Google Maps with URL:", mapUrl);
      Linking.openURL(mapUrl);
    } else {
      Alert.alert("Error", "User location or destination is missing");
      console.warn("User location or destination is missing");
    }
  };

  return (
    <View style={tw`flex-1 items-center justify-center bg-white`}>
      <Button title="Open Google Maps" onPress={openGoogleMaps} />
    </View>
  );
};

export default MapScreen;