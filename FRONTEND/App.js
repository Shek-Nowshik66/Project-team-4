import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LocationAccess from './src/Components/Locations';
import LoginPage from './src/Components/LoginPage';
import Location from './src/Components/HomePage';
import RegisterScreen from './src/Components/registration';
import ResetPasswordScreen from './src/Components/passwordReset';
import Detail from './src/Components/detail';
import LoginScreen from './src/Components/Login';
import RegisterDisplay from './src/Components/RegistrationPage';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="RegisterPage">
        <Stack.Screen name="Home" component={Location} />
        <Stack.Screen name="Location" component={LocationAccess} />
        <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name='Detail' component={Detail}/>
        <Stack.Screen name='LoginPage' component={LoginScreen}/>
        <Stack.Screen name='RegisterPage' component={RegisterDisplay}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}