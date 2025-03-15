import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, Image, ImageBackground,
  KeyboardAvoidingView, Platform, ScrollView, Keyboard, TouchableWithoutFeedback
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import tw from 'twrnc';
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SocialMedia } from "./SocialMedia";

const LoginPage = ({ navigation }) => {
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [message2, setMessage2] = useState("");

  const API_URL = "http://192.168.170.172:8000/api/login/";  // Change to your API URL

  // Fetch all registered users from API


  const handleLogin = async () => {
    if (!username && !password) {
      setMessage("Username & passwords is required");
      return;
    }
    try {
      const response = await axios.post(`${API_URL}`, {
        username,
        password,
      });
      await AsyncStorage.setItem('userToken', response.data.token);
      console.log(response.data.token);
      console.log('Login successful:', response.data);
      navigation.replace('Navigation');
    } catch (err) {
      if (err.response && err.response.data) {
        if (err.response.data.error !== username) {
          setMessage2("Incorrect password Or username");
        } 
      } else {
        setMessage('Login failed');
      }
      console.error('Login error:', err);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/tourism.png')}
      style={tw`flex-1 justify-center items-center w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
        <ScrollView
          contentContainerStyle={tw`flex-grow justify-center items-center p-5`}
          keyboardShouldPersistTaps="handled"
        >
          {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}> */}
          <View
            style={{
              backgroundColor: '#DCFCE7',
              padding: 24,
              borderRadius: 12,
              width: "100%",
              maxWidth: 400,
              opacity: 0.95,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}
          >
            <Text style={tw`text-2xl font-bold text-center text-blue-700  `}>Welcome Back</Text>
            <Text style={tw`text-gray-600 mt-2 mb-6 text-center text-base `}>Sign in to your Agyat Yatri account</Text>

            {/* Email Input */}
            <TextInput
              style={[tw`rounded-lg p-2 w-full text-base bg-white border border-green-500 shadow-md focus:border-green-700`, { elevation: 5 }]}
              placeholder="Enter your Username"
              value={username}
              onChangeText={(text) => setUsername(text)}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Password Input */}
            <TextInput
              style={[tw`rounded-lg p-2 w-full mt-3 text-base bg-white border border-green-500 shadow-md focus:border-green-700 `, { elevation: 5 }]}
              placeholder="Enter your password"
              secureTextEntry
              value={password}
              onChangeText={(text) => setPassword(text)}
            />
            {message2 ? <Text style={tw`mt-4 text-center font-semibold text-red-500`}>{message2}</Text> : null}
            {message ? <Text style={tw`mt-4 text-center font-semibold text-red-500`}>{message}</Text> : null}

            {/* Remember Me & Forgot Password */}
            <View style={tw`flex-row items-center justify-between w-full my-4 flex-wrap`}>
              <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={tw`flex-row items-center`}>
                <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2 bg-white flex items-center justify-center`}>
                  {rememberMe && <FontAwesome name="check" size={14} color="black" />}
                </View>
                <Text style={tw`text-gray-700 text-base`}>Remember me</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
                <Text style={tw`text-blue-600 text-base text-right w-full mt-2 sm:mt-0`}>Forgot password?</Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <View style={tw`flex-row justify-center w-full  flex-wrap`}>
              <TouchableOpacity
                onPress={handleLogin}
                style={tw`bg-blue-700 py-2 pt-1 pb-1 w-1/3 rounded-lg mb-4 mr-2 shadow-md`}
              >
                <Text style={tw`text-white text-center font-bold text-base`}>Sign In</Text>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <TouchableOpacity
                onPress={() => navigation.navigate('Register')}
                style={tw`bg-blue-700 py-2 pt-1 pb-1 w-1/3 rounded-lg mb-4 shadow-md`}
              >
                <Text style={tw`text-white text-center font-bold text-base`}>Sign Up</Text>
              </TouchableOpacity>
            </View>
            <SocialMedia />
          </View>
        </ScrollView>
        {/* </TouchableWithoutFeedback> */}
      </KeyboardAvoidingView>
    </ImageBackground >
  );
};

export default LoginPage;

