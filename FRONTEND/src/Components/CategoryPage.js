import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, ScrollView, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";

const CategoryScreen = ({ route }) => {
    const { category } = route.params || {}; // ✅ Get category from navigation
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      if (!category) return; // ✅ Prevent API call if category is missing
  
      console.log("Fetching places for category:", category); // ✅ Debugging
      axios.get("http://localhost:8000/api/locations")
        .then(response => {
          console.log("API Response:", response.data); // ✅ Debugging
          const filteredPlaces = response.data.filter(
            place => place.Category.toLowerCase() === category.toLowerCase()
          );
          console.log("Filtered Places:", filteredPlaces); // ✅ Debugging
          setPlaces(filteredPlaces);
        })
        .catch(error => console.error("Error fetching places:", error))
        .finally(() => setLoading(false));
    }, [category]);
  
    if (loading) {
      return <Text style={tw`text-lg text-center mt-10`}>Loading...</Text>;
    }
  
    return (
      <ScrollView contentContainerStyle={tw`flex-1 p-4 bg-white`}>
      <FlatList
        data={places}
        keyExtractor={(item, index) => `${item.placeName}-${index}`} // Ensure unique keys
        renderItem={({ item }) => (
          <View style={tw`p-4 bg-gray-100 rounded-lg mb-3`}>
            <Text style={tw`text-lg font-bold`}>{item.placeName}</Text>
            <Text style={tw`text-base text-gray-600`}>City: {item.City}</Text>
            <Text style={tw`text-base text-gray-600`}>{item.famousFor}</Text>
          </View>
        )}
      />
    </ScrollView>
    );
  };

  export default CategoryScreen;
  