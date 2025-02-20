// LoginScreen.js
import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://127.0.0.1:8000/api/';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${API_URL}login/`, {
        username,
        password,
      });
      await AsyncStorage.setItem('userToken', response.data.token);
      console.log('Login successful:', response.data);
      navigation.navigate('Home'); // Replace 'Home' with your main screen
    } catch (err) {
      setError(err.response.data.error || 'Login failed');
      console.error('Login error:', err);
    }
  };

  return (
    <View className="flex-1 justify-center p-4">
      <TextInput
        className="border border-gray-300 p-2 mb-4 rounded"
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        className="border border-gray-300 p-2 mb-4 rounded"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}
      <Button title="Login" onPress={handleLogin} />
      <Text className="text-blue-500 mt-4 text-center" onPress={() => navigation.navigate('RegisterPage')}>
        Don't have an account? Register
      </Text>
    </View>
  );
};

export default LoginScreen;