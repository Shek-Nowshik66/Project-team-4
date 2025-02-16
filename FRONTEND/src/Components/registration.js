import React, { useState } from 'react';
import { View, TextInput, Button, Text, TouchableOpacity } from 'react-native';
import axios from 'axios';
import tw from 'twrnc';

const RegisterScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const registerUser = async () => {
    try {
      const response = await axios.post('http://your-backend-url/auth/users/', {
        email,
        password,
      });
      setMessage('User registered successfully');
    } catch (error) {
      setMessage('Registration failed');
    }
  };

  return (
    <View style={tw`flex-1 justify-center items-center`}>
      <TextInput
        style={tw`border border-gray-300 rounded-lg p-2 w-0.4/2 mt-1`}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={tw`border border-gray-300 rounded-lg p-2 w-0.4/2 mt-3 mb-5`}
        placeholder="Enter your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity onPress={() => { registerUser(); navigation.navigate('Detail')}}
        style={tw`bg-blue-500 border border-gray-300 rounded-lg p-2 w-0.4/2 mt-3`}>
        <Text style={tw`text-white text-xl`}>Register</Text>
      </TouchableOpacity>
      <Text>{message}</Text>
    </View>
  );
};

export default RegisterScreen;