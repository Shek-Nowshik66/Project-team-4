import React, { useState, useEffect } from 'react';
import { View, Text, Platform, PermissionsAndroid } from 'react-native';
//import GetLocation from 'react-native-get-location'

import tw from 'twrnc';

export default function LocationAccess() {
  const [permissionGranter, setPermissionGranter] = useState(false);

  useEffect(() => {
    _getLocationPermission();
  }, []);

  async function _getLocationPermission() {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Access Permission',
            message: 'This app needs access to your location so you can use location-based features.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission is allowed')
          setPermissionGranter(true); // Update state to show success message
          //_getCurrentLocation();
        } else {
          console.log('Location permission denied');
          setPermissionGranter(false);
        }
      } catch (err) {
        console.warn(err);
      }
    }
  }

  // function _getCurrentLocation() {
  //   GetLocation.getCurrentPosition({
  //     enableHighAccuracy: true,
  //     timeout: 60000,
  //   }).then(location => {
  //     console.log('my current location is=>', location);
  //   })
  //     .catch(error => {
  //       const { code, message } = error;
  //       console.warn(code, message);
  //     })
  // }

  if (!permissionGranter) {
    return (
      <View style={tw`flex-1 items-center justify-center bg-blue-100`}>
        <Text style={tw`text-xl font-bold text-blue-900`}>
          Please allow location permission to continue..
        </Text>
      </View>
    );
  }

  return (
    <View style={tw`flex-1 items-center justify-center bg-green-100`}>
      <Text style={tw`text-xl font-bold text-green-900`}>
        Location access granted!
      </Text>
    </View>
  );
}