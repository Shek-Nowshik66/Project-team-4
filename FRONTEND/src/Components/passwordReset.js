import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import axios from 'axios';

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
    <View>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <Button title="Reset Password" onPress={resetPassword} />
      <Text>{message}</Text>
    </View>
  );
};

export default ResetPasswordScreen;