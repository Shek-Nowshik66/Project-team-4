import React from 'react';
import { SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { MenuProvider } from 'react-native-popup-menu';
// import ImageGallery from './src/Components/ImageGallery';
import LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';
import RegisterScreen from './src/Components/registration';
import ResetPasswordScreen from './src/Components/passwordReset';
import Navigation from './src/Components/Navigation';
import MapScreen from './src/Components/maps';
import CategoryScreen from './src/Components/CategoryPage';
import { LocationProvider } from './src/Components/LocationContext';
import SettingScreen from './src/Components/settings';
import ProfileScreen from './src/Components/profile';
import LogoutScreen from './src/Components/logout';
import MoreOptions from './src/Components/MoreOptions';

const Stack = createStackNavigator();

export default function App() {
  return (
     <MenuProvider>
      <LocationProvider>
        <NavigationContainer>
          <SafeAreaView style={{ flex: 1 }}>
            <Stack.Navigator initialRouteName="Navigation">
              <Stack.Screen name="Location" component={LocationAccess} />
              <Stack.Screen name="Login" component={LoginPage} />
              <Stack.Screen name="Register" component={RegisterScreen} />
              <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
              <Stack.Screen name="MapScreen" component={MapScreen} />
              <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
              {/* <Stack.Screen name="Image" component={ImageGallery} /> */}
              <Stack.Screen name="Settings" component={SettingScreen} />
              <Stack.Screen name="Profile" component={ProfileScreen} />
              <Stack.Screen name="Logout" component={LogoutScreen} />
              <Stack.Screen 
                name="Navigation" 
                component={Navigation} 
                options={{ headerShown: false }}  
              />
            </Stack.Navigator>
          </SafeAreaView>
        </NavigationContainer>
      </LocationProvider>
   </MenuProvider>
  );
}