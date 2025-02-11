
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
//import { create } from 'twrnc';
import tw from 'twrnc';
// Initialize Tailwind styles
//const tw = create(require('./tailwind.config.js'));

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={tw`flex-1 items-center justify-center bg-blue-100`}>
      <Text style={tw`text-xl font-bold text-blue-900`}>
        Welcome to Home Screen
      </Text>
      {/* <Button title="Go to Details" onPress={() => navigation.navigate('Details')} /> */}
    </View>
  );
}