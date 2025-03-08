import React from "react";
import { View, Text, Button } from 'react-native';
import tw from 'twrnc';
import Header from "./Header";

export default function ProfileScreen(){
return(
  <View style={tw`flex-1 bg-white`}>
    <Header title="Profile" style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}/>
  <View>
    <Text style={tw`text-red-500`}>Profile</Text>
    </View>
    </View>
);
}
