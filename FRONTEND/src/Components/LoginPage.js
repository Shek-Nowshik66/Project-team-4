import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from "react-native";
import tw from 'twrnc';

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={tw`flex-1 flex-row p-5 bg-white`}
    >
      {/* Left Side */}
      <View style={tw`flex-1 justify-center items-start px-5`}>
        <Text style={tw`text-3xl font-bold`}>Explore the World</Text>
        <Text style={tw`text-lg mt-2 text-gray-500`}>
          Experience virtual tourism like never before
        </Text>
        <Image
          source={require('../../assets/body.png')}
          style={tw`w-full h-40 rounded-lg mt-5`}
        />
      </View>

      {/* Right Side */}
      <View style={tw`flex-1 justify-center items-start px-5`}>
        <Text style={tw`text-2xl font-bold`}>Welcome Back</Text>
        <Text style={tw`text-gray-600 mt-1 mb-4`}>
          Sign in to your Virtual Tourism account
        </Text>

        {/* Email Input */}
        <View style={tw`w-full mb-3`}>
          <Text style={tw`text-sm text-gray-700`}>Email Address</Text>
          <TextInput
            style={tw`border border-gray-300 rounded-lg p-2 w-full mt-1`}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={tw`w-full mb-3`}>
          <Text style={tw`text-sm text-gray-700`}>Password</Text>
          <TextInput
            style={tw`border border-gray-300 rounded-lg p-2 w-full mt-1`}
            placeholder="Enter your password"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Remember Me and Forgot Password */}
        <View style={tw`flex-row items-center justify-between w-full mb-4`}>
          <TouchableOpacity style={tw`flex-row items-center`}>
            <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2`}></View>
            <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={tw`text-sm text-blue-600`}>Forgot password?</Text>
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
        <Text style={tw`text-center my-4 text-gray-600`}>Or continue with</Text>

        {/* Social Login Buttons */}
        <View style={tw`flex-row justify-between w-full`}>
          <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-2 flex-1 items-center mr-2`}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
              }}
              style={tw`w-6 h-6`}
            />
          </TouchableOpacity>
          <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-2 flex-1 items-center`}>
            <Image
              source={{
                uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png",
              }}
              style={tw`w-6 h-6`}
            />
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <Text style={tw`text-center mt-5 text-gray-600`}>
          Don't have an account?{" "}
          <Text style={tw`text-blue-600 font-bold`}>Sign Up</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginPage;