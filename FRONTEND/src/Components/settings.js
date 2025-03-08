import React from "react";
import { View, Text, Button } from 'react-native';
import tw from 'twrnc';
import Header from "./Header";

export default function SettingScreen(){
return(
  <View style={tw`flex-1 bg-white`}>
    <Header title="Settings" style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}/>
  <View>
    <Text style={tw`text-red-500`}>Settings</Text>
    </View>
    </View>
);
}