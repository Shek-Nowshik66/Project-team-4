<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions, Image } from "react-native";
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
  const [numColumns, setNumColumns] = useState(1); // State variable for number of columns
  const [key, setKey] = useState(1); // State variable for key to force re-render
  const defaultImage = require('../../assets/tourism.png'); // Default image from assets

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

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get('window').width;
      const newNumColumns = screenWidth >= 1024 ? 3 : screenWidth >= 768 ? 2 : 1;
      setNumColumns(newNumColumns);
      setKey(prevKey => prevKey + 1); // Change key to force re-render
    };

    updateNumColumns(); // Initial call
    Dimensions.addEventListener('change', updateNumColumns); // Update on screen size change

    return () => {
      Dimensions.removeEventListener('change', updateNumColumns); // Cleanup listener on unmount
    };
  }, []);

  if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
  if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

  return (
    <View style={tw`flex-1 bg-blue-100`}>
      <Text style={tw`text-2xl font-bold text-center text-gray-800 my-4`}>Locations</Text>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-between`}>
          {locations.map((item, index) => (
            <View key={item?.id ?? index} style={tw`${numColumns === 3 ? 'w-[30%]' : numColumns === 2 ? 'w-[48%]' : 'w-full'} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
              <Image
                source={item?.image ? { uri: item.image } : defaultImage}
                style={tw`w-full h-40 rounded-lg mb-4`}
                resizeMode="cover"
              />
              <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
              <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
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
      </ScrollView>
    </View>
  );
};

=======
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions } from "react-native";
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
  const [numColumns, setNumColumns] = useState(2); // State variable for number of columns
  const [key, setKey] = useState(1); // State variable for key to force re-render

  useEffect(() => {
    axios.get("http://192.168.11.230:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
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

  if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
  if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

  return (
    <View style={tw`flex-1 bg-blue-100`}>
      <Text style={tw`text-2xl font-bold text-center text-gray-800 my-4`}>Locations</Text>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-between`}>
          {locations.map((item, index) => (
            <View key={item?.id ?? index} style={tw`${numColumns === 3 ? 'w-[30%]' : 'w-full'} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
              <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
              <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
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
      </ScrollView>
    </View>
  );
};

>>>>>>> 74fe6516ad24633572c02e73d3034c5375d04f93
export default HomeScreen;