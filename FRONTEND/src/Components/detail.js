import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import axios from 'axios';
import tw from 'twrnc';

const Detail = () => {
  const [tourData, setTourData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/locations/1');
        console.log(response.data)
        setTourData(response.data["1"]);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tours:", err);
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  if (loading) {
    return (
      <View style={tw`flex items-center justify-center h-full`}>
        <ActivityIndicator size="large" color="#00BFFF" />
        <Text style={tw`text-lg font-bold mt-2`}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={tw`p-4 bg-gray-100`}>
      {tourData && (
        <View style={tw`bg-white p-4 rounded-lg shadow-md mb-4`}>
          {/* <Text style={tw`text-2xl font-bold mb-2`}>{tourData['Place Name']}</Text> */}
          <Text style={tw`text-lg text-gray-600 mb-1`}>Category: {tourData.Category}</Text>
          {/* <Text style={tw`text-lg text-gray-600 mb-1`}>City/District: {tourData['City/District']}</Text>
          <Text style={tw`text-lg text-gray-600 mb-1`}>Famous For: {tourData['Famous For']}</Text> */}
          <Text style={tw`text-lg text-gray-600`}>Location: {tourData.Latitude}, {tourData.Longitude}</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default Detail;