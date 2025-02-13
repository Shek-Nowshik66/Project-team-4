// import React from 'react';
// import { View, Text } from 'react-native';
// import { create } from 'twrnc';

// // Initialize Tailwind styles
// const tw = create(require('./tailwind.config.js'));

// const App = () => {
//   return (
//     <View style={tw`flex-1 justify-center items-center bg-softPink`}>
//       <Text style={tw`text-2xl font-bold`}>Agyat Yatri</Text>
//     </View>
//   );
// };

// export default App;


import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import  LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';

const Stack = createStackNavigator();

export default function App() {
  return (
     
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Home" component={LocationAccess} />
        <Stack.Screen name="Login" component={LoginPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}