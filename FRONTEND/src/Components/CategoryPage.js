import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, ScrollView, Image, Dimensions } from "react-native";
import { useRoute } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";
import Header from "./Header";

const CategoryScreen = ({ route }) => {
  const { category } = route.params || {};
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numColumns, setNumColumns] = useState(1);
  const [key, setKey] = useState(1);
  const defaultImage = require('../../assets/tourism.png');

  useEffect(() => {
    console.log("Fetching places for category:", category);
    axios.get("http://localhost:8000/api/locations")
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

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get('window').width;
      const newNumColumns = screenWidth >= 768 ? 3 : 1;
      setNumColumns(newNumColumns);
      setKey(prevKey => prevKey + 1);
    };

    updateNumColumns();
    Dimensions.addEventListener('change', updateNumColumns);

    return () => {
      Dimensions.removeEventListener('change', updateNumColumns);
    };
  }, []);

  if (loading) {
    return <Text style={[tw`text-lg text-center mt-10`, { fontFamily: 'sans-serif' }]}>Loading...</Text>;
  }

  return (
    <View style={tw`flex-1 bg-white`}>
      <Header title="Categories" style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]} />
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <FlatList
          key={key}
          data={places}
          keyExtractor={(item, index) => `${item.placeName}-${index}`}
          numColumns={numColumns}
          columnWrapperStyle={tw`justify-between`}
          renderItem={({ item }) => (
            <View style={tw`${numColumns === 3 ? 'w-[30%]' : 'w-full'} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
              <Image
                source={item?.image ? { uri: item.image } : defaultImage}
                style={tw`w-full h-40 rounded-lg mb-4`}
                resizeMode="cover"
              />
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