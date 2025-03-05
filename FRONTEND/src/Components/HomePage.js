import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, Touchable, TouchableOpacity } from "react-native";
import axios from "axios";
import { useContext } from "react";
import LocationContext from "./LocationContext";
import tw from "twrnc";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
  const navigation = useNavigation();
  const { setDestination } = useContext(LocationContext);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
          console.log(response.data)
          setLocations(response.data);
        } else {
          setError("Invalid data format");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
  if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

  return (
    <View style={tw`flex-1 bg-blue-100`}>
      <Text style={tw`text-2xl font-bold text-center text-gray-800 my-4`}>Locations</Text>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-between`}>
          {locations.map((item, index) => (
            <View key={item?.id ?? index} style={tw`bg-white p-6 my-2 rounded-xl shadow-lg w-[48%] md:w-1/4 border border-gray-200`}>
              <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
              <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
              {/* <Text style={tw`text-gray-700 text-center italic my-2`}>{item?.famousFor ?? "N/A"}</Text> */}
              <Text style={tw`text-gray-600 text-center`}>🌍 {item?.Latitude ?? "N/A"}, {item?.Longitude ?? "N/A"}</Text>
              <TouchableOpacity
                onPress={() => {
                  setDestination({ Latitude: item?.Latitude, longitude: item?.Longitude });
                  navigation.navigate("MapScreen")
                }}>
                <Text style={tw`text-blue-500 text-center mt-2 font-bold`}>Map</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView >
    </View >
  );
};

export default HomeScreen;



