<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
=======
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ImageBackground, KeyboardAvoidingView, Button,Platform, useWindowDimensions } from "react-native";
import { FontAwesome } from "@expo/vector-icons"; // Import FontAwesome for the checkmark
>>>>>>> 42d83faa7262a9342f0af3ea423ee62b1d3b8deb
import tw from 'twrnc';
import RegisterScreen from "./registration";
import ResetPasswordScreen from "./passwordReset";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
<<<<<<< HEAD
  const [buttonPressed, setButtonPressed] = useState(false);
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
=======
  const [showRegisterScreen, setShowRegisterScreen] = useState(false);
  const [createPassword,setCreatePassword] = useState(false)
  const { width } = useWindowDimensions();
>>>>>>> 42d83faa7262a9342f0af3ea423ee62b1d3b8deb

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const randomNum1 = Math.floor(Math.random() * 10) + 1;
    const randomNum2 = Math.floor(Math.random() * 10) + 1;
    setNum1(randomNum1);
    setNum2(randomNum2);
    setCaptchaInput("");
    setCaptchaError(false);
  };

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    if (captchaInput === '' || captchaInput !== num1 +num2) {
      setCaptchaError(true)
      return;
    }
    if (parseInt(captchaInput) !== num1 + num2) {
      setCaptchaError(true);
      generateCaptcha();
      return;
    }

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
    <ImageBackground
      source={require('../../assets/tourism.png')}
      style={tw`flex-1 justify-center items-center p-5 pt-10 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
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

            {/* CAPTCHA */}
            <View style={tw`flex-row items-center justify-center mt-4`}>
              <Text style={tw`text-gray-700 text-lg font-semibold mr-2`}>
                {num1} + {num2} =
              </Text>
              <TextInput
                style={tw`border border-gray-300 rounded-lg p-2 w-20 text-center`}
                placeholder="?"
                value={captchaInput}
                onChangeText={setCaptchaInput}
                keyboardType="numeric"
              />
            </View>
            {captchaError && <Text style={tw`text-red-500 text-sm text-center mt-2`}>Incorrect CAPTCHA. Try again.</Text>}

            {/* Remember Me & Forgot Password */}
            <View style={tw`flex-row items-center justify-between w-full my-4`}>
              <TouchableOpacity onPress={() => setRememberMe(!rememberMe)} style={tw`flex-row items-center`}>
                <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2 flex items-center justify-center`}>
                  {rememberMe && <FontAwesome name="check" size={14} color="black" />}
                </View>
                <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={tw`text-sm text-blue-600`}>Forgot password?</Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              style={tw`${buttonPressed ? 'bg-blue-700' : 'bg-blue-600'} py-2 w-full rounded-lg`}
              onPress={handleLogin}
              onPressIn={() => setButtonPressed(true)}
              onPressOut={() => setButtonPressed(false)}
            >
<<<<<<< HEAD
              <Text style={tw`text-white text-center font-bold`}>Sign In</Text>
=======
              <View style={tw`w-5 h-5 border border-gray-400 rounded mr-2 flex items-center justify-center`}>
                {rememberMe && <FontAwesome name="check" size={14} color="black" />}
              </View>
              <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              {/* <Text style={tw`text-sm text-blue-600`}>Forgot password?</Text> */}
              <button title="Forgot password" onPress = {passwordHandlePress}></button>
              {createPassword && <ResetPasswordScreen />}
>>>>>>> 42d83faa7262a9342f0af3ea423ee62b1d3b8deb
            </TouchableOpacity>

            {/* Social Login */}
            <Text style={tw`text-center my-4 text-gray-600`}>Or continue with</Text>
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

            {/* Sign Up Link */}
            <Text style={tw`text-center mt-5 text-gray-600`}>
              Don't have an account? <Text style={tw`text-blue-600 font-bold`}>Sign Up</Text>
            </Text>
          </View>
<<<<<<< HEAD
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
=======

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
>>>>>>> 42d83faa7262a9342f0af3ea423ee62b1d3b8deb
  );
};

export default LoginPage;
