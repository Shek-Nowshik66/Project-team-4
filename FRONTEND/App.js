import React from 'react';
import { View, Text } from 'react-native';
import { create } from 'twrnc';

// Initialize Tailwind styles
const tw = create(require('./tailwind.config.js'));

const App = () => {
  return (
    <View style={tw`flex-1 justify-center items-center bg-softPink`}>
      <Text style={tw`text-2xl font-bold`}>Agyat Yatri</Text>
    </View>
  );
};

export default App;

