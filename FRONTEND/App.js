
import React from 'react';
import { SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';
import RegisterScreen from './src/Components/registration';
import ResetPasswordScreen from './src/Components/passwordReset';
import Navigation from './src/Components/Navigation';
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Navigator initialRouteName="Navigation" >
          <Stack.Screen name="Location" component={LocationAccess} />
          <Stack.Screen name="Login" component={LoginPage} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          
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

