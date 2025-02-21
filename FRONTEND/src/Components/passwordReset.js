import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ImageBackground,
  KeyboardAvoidingView, Platform, ScrollView, Keyboard, TouchableWithoutFeedback
} from "react-native";
import axios from "axios"; 
import tw from 'twrnc';

const ResetPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const resetPassword = async () => {
    try {
      await axios.post("http://your-backend-url/auth/users/reset_password/", { email });
      setMessage("✅ Password reset email sent successfully!");
    } catch (error) {
      setMessage("❌ Password reset failed. Please try again.");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/tourism.png")}
      style={tw`flex-1 justify-center items-center p-5 w-full h-full`}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={tw`flex-1 w-full`}
      >
        <ScrollView contentContainerStyle={tw`flex-grow justify-center items-center w-full`}>
          <View style={tw`bg-green-100 p-6 rounded-xl shadow-2xl w-11/12 max-w-md opacity-90`}>
            <Text style={tw`text-2xl font-bold text-center text-blue-700`}>Forgot Password</Text>
            <Text style={tw`text-gray-600 mt-2 mb-6 text-center text-base`}>
              Enter your email to receive a password reset link.
            </Text>

            {/* Email Input */}
            <TextInput
              style={[
                tw`rounded-lg p-2 w-full text-base bg-white border border-green-500 shadow-md focus:border-green-700`,
                { elevation: 5 },
              ]}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Message Display */}
            {message ? <Text style={tw`mt-4 text-center font-semibold text-red-500`}>{message}</Text> : null}

            {/* Reset Password Button */}
            <TouchableOpacity
              onPress={resetPassword}
              style={tw`bg-blue-700 py-2 mt-4 w-full rounded-lg shadow-md`}
            >
              <Text style={tw`text-white text-center font-bold text-base`}>Reset Password</Text>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity onPress={() => navigation.navigate("Login")} style={tw`mt-4`}>
              <Text style={tw`text-blue-600 text-center font-semibold`}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default ResetPasswordScreen;




// import React, { useState } from 'react';
// import { View, TextInput, Button, Text, TouchableOpacity } from 'react-native';
// import axios from 'axios';
// import tw from 'twrnc';

// const ResetPasswordScreen = () => {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   const resetPassword = async () => {
//     try {
//       await axios.post('http://your-backend-url/auth/users/reset_password/', { email });
//       setMessage('Password reset email sent');
//     } catch (error) {
//       setMessage('Password reset failed');
//     }
//   };

//   return (
//     <View style={tw`flex-1 justify-center items-center `}>
//       <TextInput placeholder="Enter Email" value={email} onChangeText={setEmail} style={tw `border border-gray-300 w-0.4/2  rounded-lg p-2 mb-3 `}/>
//       <TouchableOpacity  onPress={resetPassword} style = {tw `bg-blue-500 border  border-gray-300  w-0.4/2 rounded-lg p-2 mt-3`}>
//         <Text style={tw`text-white text-xl `}>Reset Password</Text>
//         </TouchableOpacity>
//       {console.log(message)}
//       <Text style={tw`mt-4 text-red-500`}>{message}</Text>
//     </View>
//   );
// };

// export default ResetPasswordScreen;