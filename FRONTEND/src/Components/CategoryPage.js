import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, ScrollView } from "react-native";
import { useRoute } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";
import Header from "./Header";

const CategoryScreen = ({ route }) => {
  const { category } = route.params || {};
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    console.log("Fetching places for category:", category);
    axios.get("http://Localhost:8000/api/locations")
      .then(response => {
        console.log("API Response:", response.data);
        const filteredPlaces = response.data.filter(
          place => place.Category.toLowerCase() === category.toLowerCase()
        );
        console.log("Filtered Places:", filteredPlaces);
        setPlaces(filteredPlaces);
      })
      .catch(error => console.error("Error fetching places:", error))
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) {
    return <Text style={[tw`text-lg text-center mt-10`, { fontFamily: 'sans-serif' }]}>Loading...</Text>;
  }

  return (
    <View style={tw`flex-1 bg-white`}>
    <Header title="Categories" style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}/>
   <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
    {/* <ScrollView contentContainerStyle={tw`flex-1 p-4 bg-white`}> */}

      <FlatList
        data={places}
        keyExtractor={(item, index) => `${item.placeName}-${index}`}
        renderItem={({ item }) => (
          <View style={tw`p-4 bg-gray-100 rounded-lg mb-3`}>
            <Text style={[tw`text-lg font-bold`, { fontFamily: 'sans-serif' }]}>{item.placeName}</Text>
            <Text style={[tw`text-base text-gray-600`, { fontFamily: 'sans-serif' }]}>City: {item.City}</Text>
            <Text style={[tw`text-base text-gray-600`, { fontFamily: 'sans-serif' }]}>{item.famousFor}</Text>
          </View>
        )}
      />
    </ScrollView>
    </View>
  );
};

export default CategoryScreen;