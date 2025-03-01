import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons'; // Ensure you have installed @expo/vector-icons
import { View, Text, ActivityIndicator, TextInput, FlatList, TouchableOpacity, Image } from "react-native";
import axios from "axios";
import tw from 'twrnc';

const BlogScreen = ({ navigation }) => {
  const [locations, setLocations] = useState([]);  // Store API data
  const [loading, setLoading] = useState(true);    // Loading state
  const [error, setError] = useState(null);        // Error state
  const [searchText, setSearchText] = useState('');
  const [filteredLocations, setFilteredLocations] = useState([]);

  useEffect(() => {
    axios.get("http://192.168.54.249:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setLocations(response.data);
          setFilteredLocations(response.data); // Initialize filtered data with API response
        } else {
          setError("Invalid data format");
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  // Function to handle search
  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === '') {
      setFilteredLocations(locations);
    } else {
      const filtered = locations.filter((place) =>
        place.placeName.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredLocations(filtered);
    }
  };

  return (
    <View style={tw`flex-1 bg-black`}>
      {/* Search Bar */}
      <View style={tw`flex-row items-center p-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <TextInput
          style={tw`flex-1 ml-3 bg-gray-800 text-white border border-gray-600 p-2 rounded-lg`}
          placeholder="Search for places..."
          placeholderTextColor="gray"
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="white" />
      ) : error ? (
        <Text style={tw`text-red-500 p-4`}>{error}</Text>
      ) : (
        <FlatList
          data={filteredLocations}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={tw`p-4 border-b border-gray-700`}>
              <Text style={tw`text-white text-lg font-semibold`}>{item.placeName}</Text>
              <Text style={tw`text-gray-400 text-sm`}>{item.City} • {item.Category}</Text>
              <Text style={tw`text-gray-300 mt-1`}>{item.famousFor}</Text>

              <View style={tw`flex-row mt-2`}>
                <Ionicons name="location-outline" size={16} color="white" />
                <Text style={tw`text-gray-300 ml-1`}>
                  Lat: {item.Latitude}, Lon: {item.Longitude}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default BlogScreen;