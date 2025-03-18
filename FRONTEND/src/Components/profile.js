

import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import { Icon } from 'react-native-elements';
import tw from 'twrnc';

const API_URL = '"http://Localhost:8000/api/locations"'; // Replace with your API endpoint

export default function App() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        setPlaces(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  return (
    <ScrollView style={tw`flex-1 bg-gray-100`}>
      {/* Header */}
      <View style={tw`flex-row justify-between items-center bg-blue-500 p-4 pt-10`}>
        <Text style={tw`text-white text-xl font-bold`}>Travel Explorer</Text>
        <Icon name="flight" type="material" color="#fff" size={28} />
      </View>

      {/* Profile Section */}
      <View style={tw`items-center p-5`}>
        <Image 
          source={{ uri: 'https://cdn.pixabay.com/photo/2016/02/19/11/30/earth-1207009_1280.jpg' }} 
          style={tw`w-24 h-24 rounded-full mb-3`}
        />
        <Text style={tw`text-lg font-semibold`}>Welcome, Explorer!</Text>
      </View>

      {/* Famous Places List */}
      <Text style={tw`text-lg font-bold px-4`}>Famous Places</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#3498db" style={tw`mt-5`} />
      ) : (
        <FlatList
          data={places}
          keyExtractor={item => item.toString()}
          renderItem={({ item }) => (
            <View style={tw`bg-white m-3 rounded-lg shadow-lg overflow-hidden`}>
              <Image source={{ uri: item.image }} style={tw`w-full h-44`} />
              <Text style={tw`text-lg font-semibold p-3`}> {item.name}</Text>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}