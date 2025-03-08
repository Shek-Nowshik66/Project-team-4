import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from "@expo/vector-icons";
import tw from 'twrnc';


const Header = ({ title }) => {
  const navigation = useNavigation();

  return (
    <View style={tw`flex-row justify-between items-center bg-blue-300 p-1`}>
      {/* Title */}
      <Text style={tw`text-white text-lg font-bold`}>{title}</Text>

      {/* Options */}
      <View style={tw`flex-row space-x-4 `}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Text style={tw`text-white font-bold text-lg m-4`}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Text style={tw`text-white font-bold text-lg m-4`}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={tw`text-white font-bold text-lg m-4`}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Logout')}>
          <Text style={tw`text-white font-bold text-lg m-4`}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;