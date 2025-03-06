import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import tw from "twrnc";

const ExploreScreen = () => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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
      })
      .catch(error => console.error("Error fetching categories:", error));
  }, []);



  // if (loading) {
  //   return <ActivityIndicator size="large" color="#007bff" style={tw`flex-1 justify-center items-center`} />;
  // }

  return (
    <View style={tw`flex-1 bg-white p-5`}>
      <Text style={tw`text-2xl font-bold mb-4`}>Explore Categories</Text>
      <FlatList
        data={categories}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => (
          <TouchableOpacity
          style={tw`p-4 bg-blue-200 rounded-lg mb-3`}
          onPress={() => navigation.navigate("CategoryScreen", { category: item })}
        >
          <Text style={tw`text-lg font-bold text-blue-900`}>{item}</Text>
        </TouchableOpacity>
        
        )}
      />


    </View>
  );
};

export default ExploreScreen;
