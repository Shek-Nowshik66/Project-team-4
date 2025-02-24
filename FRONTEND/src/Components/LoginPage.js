import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, Image, ImageBackground,
  KeyboardAvoidingView, Platform, ScrollView, Keyboard, TouchableWithoutFeedback
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import tw from 'twrnc';

const LoginPage = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  // const [users, setUsers] = useState([]);
  // const [loading, setLoading] = useState(false);

  // const API_URL = "http://127.0.0.1:8000/api/register/";  // Change to your API URL

  // // Fetch all registered users from API
  // useEffect(() => {
  //   axios.get(API_URL)
  //     .then((response) => setUsers(response.data))
  //     .catch((error) => console.error("Error fetching users:", error));
  // }, []);

  // const handleLogin = async () => {
  //   if (!email || !password) {
  //     Alert.alert("❌ Error", "Please enter email and password.");
  //     return;
  //   }

  //   setLoading(true);
  //   const user = users.find(u => u.email === email && u.password === password);

  //   if (user) {
  //     Alert.alert("✅ Success", "Login successful!");
  //     navigation.replace("Navigation");  // Redirect to Home Page
  //   } else {
  //     Alert.alert("❌ Error", "Invalid email or password.");
  //   }

  //   setLoading(false);
  // };

  return (
    <ImageBackground
      source={require('../../assets/tourism.png')}
      style={tw`flex-1 justify-center items-center p-5 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
        {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}> */}
          <ScrollView contentContainerStyle={tw`flex-grow justify-center items-center w-full`}>
            <View style={tw`bg-green-100 p-6 rounded-xl shadow-2xl w-11/12 max-w-md opacity-90`}>
              <Text style={tw`text-2xl font-bold text-center text-blue-700 cursor-pointer `}>Welcome Back</Text>
              <Text style={tw`text-gray-600 mt-2 mb-6 text-center text-base cursor-pointer`}>Sign in to your Agyat Yatri account</Text>

              {/* Email Input */}
              <TextInput
                style={[tw`rounded-lg p-2 w-full text-base bg-white border border-green-500 shadow-md focus:border-green-700`, { elevation: 5 }]}
                placeholder="Enter your email"
                value={email}
                onChangeText={(text) => setEmail(text)}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {/* Password Input */}
              <TextInput
                style={[tw`rounded-lg p-2 w-full mt-3 text-base bg-white border border-green-500 shadow-md focus:border-green-700 `,{ elevation: 5 }]}
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={(text) => setPassword(text)}
              />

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
                  onPress={() => navigation.replace('Navigation')}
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
              {/* Social Media Buttons */}
              <View style={tw`flex-row justify-center w-full mt-3 flex-wrap`}>
                <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-3 pt-1 pb-1 flex-row items-center mr-2 shadow-md mb-2`}>
                  <Image
                    source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" }}
                    style={tw`w-6 h-6`}
                  />
                  <Text style={tw`ml-2 text-gray-700 text-base`}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity style={tw`border border-gray-300 rounded-lg pr-3 pl-3 pt-2 pb-2 flex-row items-center shadow-md mb-2`}>
                  <Image
                    source={require("../../public/svgImages/google.svg")}
                    style={tw`w-6 h-6`}
                  />
                  <Text style={tw`ml-2 text-gray-700 text-base`}>Google</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        {/* </TouchableWithoutFeedback> */}
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default LoginPage;
