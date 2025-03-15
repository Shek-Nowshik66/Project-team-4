import React, { useEffect, useState, useLayoutEffect } from "react";
import { View, Text, ScrollView, Image, Dimensions } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";

const CategoryScreen = ({ route }) => {
  const { category } = route.params || {};
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numColumns, setNumColumns] = useState(1);
  const [key, setKey] = useState(1);
  const defaultImage = require('../../assets/tourism.png');
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: category,
    });
  }, [navigation, category]);

  useEffect(() => {
    console.log("Fetching places for category:", category);
    axios.get("http://192.168.170.172:8000/api/locations")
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
      <ScrollView contentContainerStyle={[tw`p-4`, { flexGrow: 1 }]} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-start gap-10 align-center`}>
          {places.map((item, index) => (
            <View key={item?.id ?? index} style={tw`${numColumns === 3 ? 'w-[30%]' : 'w-full'} bg-white p-6 mb-4 rounded-xl shadow-lg border border-gray-200`}>
              <Image
                source={item?.images && item.images.length > 0 ? { uri: item.images[0] } : defaultImage}
                style={tw`w-full h-40 rounded-lg mb-4`}
                resizeMode="cover"
              />
              <Text style={[tw`text-lg font-bold`, { fontFamily: 'sans-serif' }]}>{item.placeName}</Text>
              <Text style={[tw`text-base text-gray-600`, { fontFamily: 'sans-serif' }]}>City: {item.City}</Text>
              <Text style={[tw`text-base text-gray-600`, { fontFamily: 'sans-serif' }]}>{item.famousFor}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default CategoryScreen;