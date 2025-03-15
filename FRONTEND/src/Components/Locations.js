import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import * as Location from 'expo-location';
import tw from 'twrnc';
import axios from 'axios';
import { useContext } from "react";
import LocationContext from "./LocationContext";

export default function LocationAccess({navigation}) {
  const { setUserLocation } = useContext(LocationContext);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    _getLocationPermission();
  }, []);

  async function _getLocationPermission() {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        console.log('Location permission granted');
        setPermissionGranted(true);
      } else {
        console.log('Location permission denied');
        setPermissionGranted(false);
      }
    } catch (error) {
      console.warn('Error requesting location permission:', error);
    }
  }

  async function _getUserLocation() {
    try {
      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const { latitude, longitude } = currentLocation.coords;
      setLocation({ latitude, longitude });

      setUserLocation({ latitude, longitude });

      console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
      await axios.post('http://192.168.170.172:8000/api/save-location/',{
        "latitude" : latitude,
        "longitude" : longitude,
      })
      
      navigation.navigate('Navigation');
    } catch (error) {
      console.error('Error fetching location:', error);
    }
  }

 

  if (!permissionGranted) {
    return (
      <View style={tw`flex-1 items-center justify-center bg-blue-100`}>
        <Text style={tw`text-xl font-bold text-blue-900`}>
          Please allow location permission to continue...
        </Text>
      </View>
    );
  }

  return (
    <View style={tw`flex-1 items-center justify-center bg-green-100`}>
      <Button title="Get Location" onPress={_getUserLocation} />
      {/* {location && (
        <Text style={tw`text-lg text-black mt-4`}>
          Latitude: {location.latitude}, Longitude: {location.longitude}
        </Text>
      )} */}
    </View>
  );
}


