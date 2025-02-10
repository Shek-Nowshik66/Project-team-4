import React from 'react';
import { View, Text } from 'react-native';
import { tw } from 'twrnc';

const App = () => {
  return (
    <View style={tw`flex-1 justify-center items-center`}>
      <Text style={tw`text-2xl font-bold`}>Hello, World!</Text>
    </View>
  );
};

export default App;