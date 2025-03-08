import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import tw from "twrnc";

const DetailScreen = ({ route }) => {
  const { item } = route.params;

  return (
    <ScrollView style={tw`flex-1 bg-blue-100 p-4`}>
      <Image
        source={item?.image ? { uri: item.image } : require('../../assets/tourism.png')}
        style={tw`w-full h-60 rounded-xl mb-4`}
        resizeMode="cover"
      />
      <Text style={tw`text-2xl font-semibold text-gray-900 mb-2`}>{item?.placeName ?? "Unknown"}</Text>
      <Text style={tw`text-lg text-gray-600 mb-2`}>{item?.City ?? "N/A"}</Text>
      <Text style={tw`text-base text-gray-700`}>{item?.famousFor ?? "N/A"}</Text>
    </ScrollView>
  );
};

export default DetailScreen;