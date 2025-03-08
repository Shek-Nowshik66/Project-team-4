import React, { useContext } from "react";
import { View, Button } from "react-native";
import { Linking } from "react-native";
import tw from "twrnc";
import LocationContext from "./LocationContext";

const MapScreen = () => {
  const { userLocation, destination } = useContext(LocationContext);

  const openGoogleMaps = () => {
    if (userLocation && destination) {
      const url = `https://www.google.com/maps/dir/${userLocation.latitude},${userLocation.longitude}/${destination.latitude},${destination.longitude}`;
      Linking.openURL(url);
    } else {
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


