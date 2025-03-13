
import React, { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { 
  View, Text, ActivityIndicator, TextInput, TouchableOpacity, Dimensions, ScrollView 
} from "react-native";
import axios from "axios";
import tw from "twrnc";

const BlogScreen = ({ navigation }) => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [numColumns, setNumColumns] = useState(1);
  const [key, setKey] = useState(1);
  const [filteredLocations, setFilteredLocations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/locations") // ✅ Fixed URL casing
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

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get("window").width;
      const newNumColumns = screenWidth >= 768 ? 3 : 1;
      setNumColumns(newNumColumns);
      setKey((prevKey) => prevKey + 1);
    };

    const subscription = Dimensions.addEventListener("change", updateNumColumns);
    updateNumColumns();

    return () => subscription?.remove(); // ✅ Correct way to remove listener
  }, []);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === "") {
      setFilteredLocations(locations);
      setError(null);
    } else {
      const filtered = locations.filter((place) =>
        place.placeName.toLowerCase().includes(text.toLowerCase())
      );

      setFilteredLocations(filtered);
      setError(filtered.length === 0 ? "No results found" : null); // ✅ Fixed error handling
    }
  };

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) {
      return <Text>{text}</Text>;
    }
    const parts = text.split(new RegExp((`${highlight}`), "gi"));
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
      {/* Search Bar */}
      <View style={tw`flex-row items-center p-4 bg-blue-500 rounded-b-3xl shadow-md`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <TextInput
          style={tw`flex-1 ml-3 bg-white text-black border border-gray-300 p-2 rounded-lg shadow-sm`}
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
        <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
          <View style={tw`flex-row flex-wrap justify-between`}>
            {filteredLocations.map((item, index) => (
              <View 
                key={item?.id ?? index} 
                style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-4 mb-4 rounded-2xl shadow-lg`}
              >
                <Text style={tw`text-black text-xl font-bold`}>
                  {highlightText(item.placeName, searchText)}
                </Text>
                <Text style={tw`text-gray-700 text-sm`}>
                  {highlightText(item.City, searchText)} • {highlightText(item.Category, searchText)}
                </Text>
                <Text style={tw`text-gray-600 mt-1`}>
                  {highlightText(item.famousFor, searchText)}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default BlogScreen;