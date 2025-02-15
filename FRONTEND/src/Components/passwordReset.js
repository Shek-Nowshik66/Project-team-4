import React, { useState } from 'react';
import { View, TextInput, Button, Text, TouchableOpacity } from 'react-native';
import axios from 'axios';
import tw from 'twrnc';

const ResetPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const resetPassword = async () => {
    try {
      await axios.post('http://your-backend-url/auth/users/reset_password/', { email });
      setMessage('Password reset email sent');
    } catch (error) {
      setMessage('Password reset failed');
    }
  };

  return (
    <View style={tw`flex-1 justify-center items-center `}>
      <TextInput placeholder="Enter Email" value={email} onChangeText={setEmail} style={tw `border border-gray-300 w-0.4/2  rounded-lg p-2 mb-3 `}/>
      <TouchableOpacity  onPress={resetPassword} style = {tw `bg-blue-500 border  border-gray-300  w-0.4/2 rounded-lg p-2 mt-3`}>
        <Text style={tw`text-white text-xl `}>Reset Password</Text>
        </TouchableOpacity>
      {console.log(message)}
      <Text style={tw`mt-4 text-red-500`}>{message}</Text>
    </View>
  );
};

export default ResetPasswordScreen;