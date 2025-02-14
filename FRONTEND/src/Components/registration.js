import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import axios from 'axios';

const RegisterScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const registerUser = async () => {
    try {
      const response = await axios.post('http://your-backend-url/auth/users/', {
        username,
        password,
      });
      setMessage('User registered successfully');
    } catch (error) {
      setMessage('Registration failed');
    }
  };

  return (
    <View>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Register" onPress={registerUser} />
      <Text>{message}</Text>
    </View>
  );
};

export default RegisterScreen;