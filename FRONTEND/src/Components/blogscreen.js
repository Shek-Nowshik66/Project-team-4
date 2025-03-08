import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons'; 
import { View, Text, ActivityIndicator, TextInput, FlatList, TouchableOpacity } from "react-native";
import axios from "axios";
import tw from 'twrnc';
import Header from "./Header";

const BlogScreen = ({ navigation }) => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [filteredLocations, setFilteredLocations] = useState([]);

  useEffect(() => {
    axios.get("http://Localhost:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setLocations(response.data);
          setFilteredLocations(response.data);
        } else {
          setError("Invalid data format");
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === '') {
      setFilteredLocations(locations);
    } else {
      const filtered = locations.filter((place) =>
        place.placeName.toLowerCase().includes(text.toLowerCase())
      );
      if (text !== '' && filtered.length === 0) {
        setError('No results found');
      } else {
        setError(null);
      }
      setFilteredLocations(filtered);
    }
  };

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) {
      return <Text>{text}</Text>;
    }
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <Text>
        {parts.map((part, index) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <Text key={index} style={tw`bg-yellow-200`}>{part}</Text>
          ) : (
            part
          )
        )}
      </Text>
    );
  };

  return (
    <View style={tw`flex-1 bg-blue-100`}>
       <Header title="Blog"/>
      {/* Search Bar */}
      <View style={tw`flex-row items-center p-4 bg-blue-500 rounded-b-3xl shadow-md`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <TextInput
          style={tw`flex-1 ml-3 bg-white text-black border border-gray-300 p-2 rounded-full shadow-sm`}
          placeholder="Search places..."
          placeholderTextColor="gray"
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>

      {loading ? (
        <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />
      ) : error ? (
        <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>{error}</Text>
      ) : (
        <FlatList
          data={filteredLocations}
          keyExtractor={(item, index) => index.toString()}
          numColumns={1}  // Ensures a single row layout
          contentContainerStyle={tw`p-4`}
          renderItem={({ item }) => (
            <View style={tw`bg-white p-4 mb-4 rounded-2xl shadow-lg`}>
              <Text style={tw`text-black text-xl font-bold`}>{highlightText(item.placeName, searchText)}</Text>
              <Text style={tw`text-gray-700 text-sm`}>{highlightText(item.City, searchText)} • {highlightText(item.Category, searchText)}</Text>
              <Text style={tw`text-gray-600 mt-1`}>{highlightText(item.famousFor, searchText)}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default BlogScreen;