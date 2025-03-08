<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, ImageBackground, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";
import { ScrollView } from "react-native-gesture-handler";
import { useWindowDimensions } from 'react-native';

const ExploreScreen = () => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numColumns, setNumColumns] = useState(2);
  const [key, setKey] = useState(1);
  const defaultImage = require('../../assets/tourism.png');

  useEffect(() => {
    axios.get("http://localhost:8000/api/locations")
      .then(response => {
        console.log("API Response:", response.data);

        if (!response.data || response.data.length === 0) {
          console.error("No data found in API response!");
          return;
        }

        const validData = response.data.filter(item => item.Category);
        const uniqueCategories = [...new Set(validData.map(item => item.Category))];

        console.log("Extracted Categories:", uniqueCategories);
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching categories:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get('window').width;
      const newNumColumns = screenWidth >= 768 ? 4 : 2;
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
    return <ActivityIndicator size="large" color="#007bff" style={tw`flex-1 justify-center items-center`} />;
  }

  return (
    <View style={tw`flex-1 bg-white`}>
      <Text style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}>Explore Categories</Text>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <FlatList
          key={key}
          data={categories}
          keyExtractor={(item, index) => `${item}-${index}`}
          numColumns={numColumns}
          columnWrapperStyle={tw`justify-between`}
          renderItem={({ item }) => (
            <View style={tw`${numColumns === 4 ? 'w-[23%]' : 'w-[48%]'} mb-4`}>
              <TouchableOpacity onPress={() => navigation.navigate("CategoryScreen", { category: item })}>
                <ImageBackground
                  source={defaultImage}
                  style={tw`w-full h-40 rounded-lg overflow-hidden justify-end`}
                  imageStyle={tw`rounded-lg`}
                >
                  <View style={tw`bg-black bg-opacity-50 p-2`}>
                    <Text style={[tw`text-white text-lg font-bold`, { fontFamily: 'sans-serif' }]}>{item}</Text>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
};

=======
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, ImageBackground, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";
import { ScrollView } from "react-native-gesture-handler";

const ExploreScreen = () => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numColumns, setNumColumns] = useState(2);
  const [key, setKey] = useState(1);
  const defaultImage = require('../../assets/tourism.png');

  useEffect(() => {
    axios.get("http://192.168.11.230:8000/api/locations")
      .then(response => {
        console.log("API Response:", response.data);

        if (!response.data || response.data.length === 0) {
          console.error("No data found in API response!");
          return;
        }

        const validData = response.data.filter(item => item.Category);
        const uniqueCategories = [...new Set(validData.map(item => item.Category))];

        console.log("Extracted Categories:", uniqueCategories);
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching categories:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get('window').width;
      const newNumColumns = screenWidth >= 768 ? 4 : 2;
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
    return <ActivityIndicator size="large" color="#007bff" style={tw`flex-1 justify-center items-center`} />;
  }

  return (
    <View style={tw`flex-1 bg-white`}>
      <Text style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}>Explore Categories</Text>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <FlatList
          key={key}
          data={categories}
          keyExtractor={(item, index) => `${item}-${index}`}
          numColumns={numColumns}
          columnWrapperStyle={tw`justify-between`}
          renderItem={({ item }) => (
            <View style={tw`${numColumns === 4 ? 'w-[23%]' : 'w-[48%]'} mb-4`}>
              <TouchableOpacity onPress={() => navigation.navigate("CategoryScreen", { category: item })}>
                <ImageBackground
                  source={defaultImage}
                  style={tw`w-full h-40 rounded-lg overflow-hidden justify-end`}
                  imageStyle={tw`rounded-lg`}
                >
                  <View style={tw`bg-black bg-opacity-50 p-2`}>
                    <Text style={[tw`text-white text-lg font-bold`, { fontFamily: 'sans-serif' }]}>{item}</Text>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
};

>>>>>>> 74fe6516ad24633572c02e73d3034c5375d04f93
export default ExploreScreen;