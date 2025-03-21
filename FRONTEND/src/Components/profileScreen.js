<<<<<<< HEAD

import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import tw from 'twrnc';
=======
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
} from "react-native";
import tw from "twrnc";
import * as ImagePicker from "expo-image-picker";
import { FontAwesome } from "@expo/vector-icons";
>>>>>>> b6daa71722429c24006e3fead325459936d9730f

const ProfileScreen = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState("https://via.placeholder.com/150");
  const { width } = useWindowDimensions();
  const numColumns = width > 768 ? 4 : 2;

  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
  };

  useEffect(() => {
    fetch("http://localhost:8000/api/locations")
      .then((response) => response.json())
      .then((data) => {
        setPlaces(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleProfilePictureUpdate = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission Denied", "You need to allow access to your media library.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const selectedImage = result.assets[0].uri;
      setProfileImage(selectedImage);
      Alert.alert("Success", "Profile picture updated successfully.");
    }
  };

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={tw`mt-2`}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={tw`flex-1 bg-white px-4 pt-4`}>
      <View style={tw`flex-row items-center mb-6`}>
        <View style={tw`relative`}>
          <TouchableOpacity onPress={handleProfilePictureUpdate}>
            <Image source={{ uri: profileImage }} style={tw`w-20 h-20 rounded-full border-2 border-blue-500`} />
            <View style={tw`absolute bottom-0 right-0 bg-blue-500 p-1 rounded-full`}>
              <FontAwesome name="pencil" size={16} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        <View style={tw`ml-4`}>
          <Text style={tw`text-xl font-bold`}>{user.name}</Text>
          <Text style={tw`text-gray-600`}>{user.email}</Text>
        </View>
      </View>

      <Text style={tw`text-2xl font-bold text-center mb-4`}>Top Attractions</Text>

      <FlatList
        data={places}
        key={numColumns}
        keyExtractor={(item, index) => index.toString()}
        numColumns={numColumns}
        renderItem={({ item }) => (
          <View style={tw`flex-1 bg-gray-100 rounded-lg p-4 m-2 shadow`}>
            {item.images && item.images.length > 0 && (
              <Image
                source={{ uri: item.images[0] }}
                style={tw`w-full h-40 rounded-lg mb-2`}
              />
            )}
            <Text style={tw`text-lg font-bold mb-1`}>{item.placeName}</Text>
            <Text style={tw`text-sm text-gray-500`}>{item.city}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default ProfileScreen;
