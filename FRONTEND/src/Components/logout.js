import React from "react";
import { View, Text, Button } from 'react-native';
import tw from 'twrnc';

export default function LogoutScreen(){
return(
  <View>
    <Text style={tw`text-red-500`}>Logout</Text>
    </View>
);
}