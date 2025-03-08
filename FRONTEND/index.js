import { registerRootComponent } from 'expo';
import App from './App'; // or wherever your main App component is located
import { LogBox } from 'react-native';

LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message

registerRootComponent(App);