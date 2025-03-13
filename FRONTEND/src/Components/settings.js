import React from "react";
import { View, Text, Button } from 'react-native';
import tw from 'twrnc';


export default function SettingScreen(){
return(
  <View style={tw`flex-1 bg-white`}>
  <View>
    <Text style={tw`text-red-500`}>Settings</Text>
    </View>
    </View>
);
}