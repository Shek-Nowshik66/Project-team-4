// RegisterScreen.js
import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

const RegisterDisplay = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    try {
      const response = await axios.post(`${ API_URL }register/`, {
        username,
        email,
        password,
      });
      console.log('Registration successful:', response.data);
      navigation.navigate('LoginPage');
    } catch (err) {
      setError(err.response.data.error || 'Registration failed');
      console.error('Registration error:', err);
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
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        className="border border-gray-300 p-2 mb-4 rounded"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error ? <Text className="text-red-500 mb-4">{error}</Text> : null}
      <Button title="Register" onPress={handleRegister} />
      <Text className="text-blue-500 mt-4 text-center" onPress={() => navigation.navigate('LoginPage')}>
        Already have an account? Login
      </Text>
    </View>
  );
};

export default RegisterDisplay;