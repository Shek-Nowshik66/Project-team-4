import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Keyboard, TouchableWithoutFeedback } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import tw from 'twrnc';

const LoginPage = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);


  return (
    <ImageBackground
      source={require('../../assets/tourism.png')}
      style={tw`flex-1 justify-center items-center p-5 pt-10 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={tw`flex-grow justify-center items-center w-full`}>
            <View style={tw`bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-md opacity-90`}>
              <Text style={tw`text-2xl font-bold text-center`}>Welcome Back</Text>
              <Text style={tw`text-gray-600 mt-1 mb-4 text-center`}>
                Sign in to your Agyat Yatri account
              </Text>

              {/* Email Input */}
              <TextInput
                style={tw`border border-gray-300 rounded-lg p-2 w-full mt-1`}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {/* Password Input */}
              <TextInput
                style={tw`border border-gray-300 rounded-lg p-2 w-full mt-3`}
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              {/* Remember Me & Forgot Password */}
              <View style={tw`flex-row items-center justify-between w-full my-4`}>
                <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={tw`flex-row items-center`}>
                  <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2 flex items-center justify-center`}>
                    {rememberMe && <FontAwesome name="check" size={14} color="black" />}
                  </View>
                  <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
                  <Text style={tw`text-sm text-blue-600`}>Forgot password?</Text>
                </TouchableOpacity>
              </View>

              {/* Sign In Button */}
              <TouchableOpacity onPress={()=> navigation.navigate('Detail')}
                style={tw`bg-blue-700 py-2 w-full rounded-lg mb-4`}
              >
                <Text style={tw`text-white text-center font-bold`}>Sign In</Text>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <TouchableOpacity  onPress={() => navigation.navigate('Register')}
                style={tw`bg-blue-700 py-2 w-full rounded-lg mb-3`}
              >
                <Text style={tw`text-white text-center font-bold`}>Sign Up</Text>
              </TouchableOpacity>

              {/* Social Media Buttons */}
              <View style={tw`flex-row justify-center w-full`}>
                <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-2 flex-row items-center mr-2`}>
                  <Image
                    source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" }}
                    style={tw`w-6 h-6`}
                  />
                  <Text style={tw`ml-2`}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-2 flex-row items-center`}>
                  <Image
                    source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/0/09/Google_Logo.svg" }}
                    style={tw`w-6 h-6`}
                  />
                  <Text style={tw`ml-2`}>Google</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default LoginPage;