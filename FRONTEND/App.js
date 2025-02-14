
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import  LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
<<<<<<< HEAD
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Home" component={LocationAccess} />
=======
      <Stack.Navigator initialRouteName="Location">
        <Stack.Screen name="Location" component={LocationAccess} />
>>>>>>> 92a4a10872e1c07848b8fba763e49e7dee25cc1c
        <Stack.Screen name="Login" component={LoginPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}