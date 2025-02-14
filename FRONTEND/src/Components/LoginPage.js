import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ImageBackground, KeyboardAvoidingView, Button,Platform, useWindowDimensions } from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // Import FontAwesome for the checkmark
import tw from 'twrnc';
import RegisterScreen from "./registration";
import ResetPasswordScreen from "./passwordReset";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showRegisterScreen, setShowRegisterScreen] = useState(false);
  const [createPassword,setCreatePassword] = useState(false)
  const { width } = useWindowDimensions();

  const isLargeScreen = width >= 768; // Adjust for tablets/desktops

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Remember Me:", rememberMe);
  };

  const handlePress = () => {
    setShowRegisterScreen(true);
  };

  const passwordHandlePress = () => {
    setCreatePassword(true);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={tw`flex-1 bg-white p-5`}
    >
      <View style={tw`${isLargeScreen ? 'flex-row' : 'flex-col'} flex-1`}> 
        {/* Left Side (Image) */}
        <ImageBackground
          source={require('../../assets/tourism.png')}
          style={tw` p-5 pt-10 w-150 h-100 md:h-full`}
          imageStyle={tw`rounded-lg`}
        >
          <Text style={tw`text-4xl md:text-5xl font-bold text-grey-400`}>Explore the World</Text>
          <Text style={tw`text-lg md:text-2xl text-darkgrey-600 mt-2`}>
            Experience virtual tourism like never before
          </Text>
        </ImageBackground>

        {/* Right Side (Login Form) */}
        <View style={tw`flex-1 justify-center items-center px-5 w-full`}>
          <Text style={tw`text-2xl font-bold`}>Welcome Back</Text>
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
            <TouchableOpacity
              style={tw`flex-row items-center`}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2 flex items-center justify-center`}>
                {rememberMe && <FontAwesome name="check" size={14} color="black" />}
              </View>
              <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              {/* <Text style={tw`text-sm text-blue-600`}>Forgot password?</Text> */}
              <button title="Forgot password" onPress = {passwordHandlePress}></button>
              {createPassword && <ResetPasswordScreen />}
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={tw`bg-blue-600 py-2 w-full rounded-lg`}
            onPress={handleLogin}
          >
            <Text style={tw`text-white text-center font-bold`}>Sign In</Text>
          </TouchableOpacity>

          {/* Continue with */}
          <Button title="Create An Account" onPress={handlePress} />
          {showRegisterScreen && <RegisterScreen />}
          {/* Social Login */}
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
                source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" }}
                style={tw`w-6 h-6`}
              />
              <text style={tw`ml-2`}>Google</text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <Text style={tw`text-center mt-5 text-gray-600`}>
            Don't have an account? <Text style={tw`text-blue-600 font-bold`}>Sign Up</Text>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginPage;