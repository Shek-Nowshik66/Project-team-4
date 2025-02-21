import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableOpacity
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import tw from "twrnc";
import axios from 'axios'; // Make sure to import axios

const RegisterPage = ({ navigation }) => {
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState(null); // Define the error state

  const handleInputChange = (field, value) => {
    setUserData((prevState) => ({
      ...prevState,
      [field]: value
    }));
  };

  const API_URL = 'http://127.0.0.1:8000/api/'; // Update the port if necessary

  const handleRegister = async () => {
    try {
      const response = await axios.post(`${API_URL}register/`, {
        username: userData.username,
        email: userData.email,
        password: userData.password,
      });
      console.log('Registration successful:', response.data);
      navigation.navigate('LoginPage');
    } catch (err) {
      const errorMessage = err.response ? err.response.data.error : 'Registration failed';
      setError(errorMessage);
      console.error('Registration error:', err);
    }
  };

  const handleSignUp = () => {
    const { username, email, password, confirmPassword } = userData;

    if (!username || !email || !password || !confirmPassword) {
      alert("❌ All fields are required!");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("❌ Enter a valid email address!");
      return;
    }
    if (password.length < 6) {
      alert("❌ Password must be at least 6 characters long!");
      return;
    }
    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }
    if (!agreeTerms) {
      alert("❌ You must agree to the terms and conditions!");
      return;
    }

    alert("✅ Registration successful!");
    navigation.navigate("Login");
  };

  return (
    <ImageBackground
      source={require("../../assets/tourism.png")}
      style={tw`flex-1 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1`}
      >
        <ScrollView
          contentContainerStyle={tw`flex-grow justify-center items-center p-5`}
          keyboardShouldPersistTaps="handled"
        >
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
            <Text style={tw`text-2xl font-bold text-center`}>Create Account</Text>
            <Text style={tw`text-gray-600 mt-1 mb-4 text-center`}>
              Sign up to start your journey with Agyat Yatri
            </Text>

            <TextInput
              style={[tw`border border-gray-300 rounded-lg bg-white p-2 w-full mt-3 border border-green-500`, { elevation: 5 }]}
              placeholder="User Name"
              value={userData.username}
              onChangeText={(text) => handleInputChange("username", text)}
              autoCapitalize="words"
            />

            <TextInput
              style={[tw`border border-gray-300 rounded-lg bg-white  p-2 w-full mt-3 border border-green-500`, { elevation: 5 }]}
              placeholder="Enter your email"
              value={userData.email}
              onChangeText={(text) => handleInputChange("email", text)}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={[tw`border border-gray-300 rounded-lg bg-white p-2 w-full mt-3 border border-green-500`, { elevation: 5 }]}
              placeholder="Enter your password"
              secureTextEntry
              value={userData.password}
              onChangeText={(text) => handleInputChange("password", text)}
            />

            <TextInput
              style={[tw`border border-gray-300 rounded-lg bg-white p-2 w-full mt-3 border border-green-500`, { elevation: 5 }]}
              placeholder="Confirm your password"
              secureTextEntry
              value={userData.confirmPassword}
              onChangeText={(text) => handleInputChange("confirmPassword", text)}
            />

            <Pressable
              onPress={() => setAgreeTerms(!agreeTerms)}
              style={tw`flex-row items-center justify-start w-full my-4`}
            >
              <View
                style={tw`w-5 h-5 border border-gray-400 rounded mr-2 bg-white flex items-center justify-center`}
              >
                {agreeTerms && <FontAwesome name="check" size={14} color="black" />}
              </View>
              <Text style={tw`text-sm text-gray-700`}>
                I agree to the terms and conditions
              </Text>
            </Pressable>

            <Pressable
              onPress={handleSignUp && handleRegister}
              style={tw`bg-blue-700 py-2 w-1/2 self-center rounded-lg bg-blue  mb-4`}
            >
              <Text style={tw`text-white text-center font-bold`}>Sign Up</Text>
            </Pressable>

            <View style={tw`flex-row justify-center items-center`}>
              <Text style={tw`text-sm text-gray-600`}>
                Already have an account?{" "}
              </Text>
              <Pressable onPress={() => navigation.navigate("Login")}>
                <Text style={tw`text-sm text-blue-600`}>Log In</Text>
              </Pressable>
            </View>

            <View style={tw`flex-row justify-center w-full pt-4`}>
              <TouchableOpacity style={tw`border border-gray-300 rounded-lg  p-2 flex-row items-center mr-2`}>
                <Image
                  source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" }}
                  style={tw`w-6 h-6`}
                />
                <Text style={tw`ml-2`}>Facebook</Text>
              </TouchableOpacity>
              <TouchableOpacity style={tw`border border-gray-300 rounded-lg  p-2 flex-row items-center`}>
                <Image
                  source={require("../../public/svgImages/google.svg")}
                  style={tw`w-6 h-6`}
                />
                <Text style={tw`ml-2`}>Google</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default RegisterPage;