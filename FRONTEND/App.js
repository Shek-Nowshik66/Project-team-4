
import React from 'react';
import { SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import tw from 'twrnc';
import LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';
import RegisterScreen from './src/Components/registration';
import ResetPasswordScreen from './src/Components/passwordReset';
import Navigation from './src/Components/Navigation';  
import RegisterDisplay from './src/Components/RegistrationPage';
import LoginScreen from './src/Components/Login';
import HomeScreen from './src/Components/HomePage';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Navigator initialRouteName="Login" >
          <Stack.Screen name="Location" component={LocationAccess} />
          <Stack.Screen name="Login" component={LoginPage} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />

          {/* bhaai register  and login*/}
          <Stack.Screen name="RegisterDisplay" component={RegisterDisplay} />
          <Stack.Screen name="LoginDisplay" component={LoginScreen} />
          
          {/* Tab navigation (Main app page) */}
          <Stack.Screen 
            name="Navigation" 
            component={Navigation} 
            options={{ headerShown: false }}  // Hide header for the tab navigator
          />
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
}