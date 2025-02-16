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
        const response = await axios.get('http://127.0.0.1:8000/api/locations/');
        console.log(response.data)
        setTourData(response.data);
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
          <Text style={tw`text-2xl font-bold mb-2`}>{tourData[0]['placeName']}</Text>
          <Text style={tw`text-lg text-gray-600 mb-1`}>Category: {tourData[0].Category}</Text>
          <Text style={tw`text-lg text-gray-600 mb-1`}>City/District: {tourData[0]['City/District']}</Text>
          <Text style={tw`text-lg text-gray-600 mb-1`}>Famous For: {tourData[0]['famousFor']}</Text>
          <Text style={tw`text-lg text-gray-600`}>Location: {tourData[0].Latitude}, {tourData[0].Longitude}</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default Detail;