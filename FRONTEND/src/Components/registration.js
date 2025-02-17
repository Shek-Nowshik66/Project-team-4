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
  Keyboard
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import tw from "twrnc";

const RegisterPage = ({ navigation }) => {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Handle Input Changes
  const handleInputChange = (field, value) => {
    setUserData({ ...userData, [field]: value });
  };

  // Handle Sign-Up Validation
  const handleSignUp = () => {
    const { firstName, lastName, email, password, confirmPassword } = userData;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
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
      style={tw`flex-1 justify-center items-center p-5 pt-10 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
        <Pressable onPress={Keyboard.dismiss} style={tw`flex-1 w-full`}>
          <ScrollView
            contentContainerStyle={tw`flex-grow justify-center items-center w-full`}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                backgroundColor: "white",
                padding: 24,
                borderRadius: 12,
                width: "90%",
                maxWidth: 400,
                opacity: 0.9,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                elevation: 5, // For Android shadow
              }}
            >
              <Text style={tw`text-2xl font-bold text-center`}>
                Create Account
              </Text>
              <Text style={tw`text-gray-600 mt-1 mb-4 text-center`}>
                Sign up to start your journey with Agyat Yatri
              </Text>

              {/* Input Fields */}
              {[
                { label: "First Name", field: "firstName", autoCapitalize: "words" },
                { label: "Last Name", field: "lastName", autoCapitalize: "words" },
                { label: "Enter your email", field: "email", keyboardType: "email-address", autoCapitalize: "none" },
                { label: "Enter your password", field: "password", secureTextEntry: true },
                { label: "Confirm your password", field: "confirmPassword", secureTextEntry: true }
              ].map(({ label, field, ...props }, index) => (
                <TextInput
                  key={index}
                  style={tw`border border-gray-300 rounded-lg p-2 w-full mt-3`}
                  placeholder={label}
                  value={userData[field]}
                  onChangeText={(text) => handleInputChange(field, text)}
                  {...props}
                />
              ))}

              {/* Agree to Terms */}
              <Pressable
                onPress={() => setAgreeTerms(!agreeTerms)}
                style={tw`flex-row items-center justify-start w-full my-4`}
              >
                <View
                  style={tw`w-5 h-5 border border-gray-400 rounded mr-2 flex items-center justify-center`}
                >
                  {agreeTerms && <FontAwesome name="check" size={14} color="black" />}
                </View>
                <Text style={tw`text-sm text-gray-700`}>
                  I agree to the terms and conditions
                </Text>
              </Pressable>

              {/* Sign Up Button */}
              <Pressable
                onPress={handleSignUp}
                style={tw`bg-blue-700 py-2 w-full rounded-lg mb-4`}
              >
                <Text style={tw`text-white text-center font-bold`}>Sign Up</Text>
              </Pressable>

              {/* Login Link */}
              <View style={tw`flex-row justify-center items-center`}>
                <Text style={tw`text-sm text-gray-600`}>
                  Already have an account?{" "}
                </Text>
                <Pressable onPress={() => navigation.navigate("Login")}>
                  <Text style={tw`text-sm text-blue-600`}>Log In</Text>
                </Pressable>
              </View>

              {/* Social Media Buttons */}
              <View style={tw`flex-row justify-center w-full mt-4`}>
                {[
                  {
                    label: "Facebook",
                    uri: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
                  },
                  {
                    label: "Google",
                    uri: "https://upload.wikimedia.org/wikipedia/commons/0/09/Google_Logo.svg",
                  },
                ].map(({ label, uri }, index) => (
                  <Pressable
                    key={index}
                    style={tw`border border-gray-300 rounded-lg p-2 flex-row items-center mx-1`}
                  >
                    <Image source={{ uri }} style={tw`w-6 h-6`} />
                    <Text style={tw`ml-2`}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>
        </Pressable>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default RegisterPage;
