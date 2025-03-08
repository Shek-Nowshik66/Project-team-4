import {
  View, Text, TouchableOpacity, Image
} from "react-native";
import tw from 'twrnc';

export const SocialMedia = () => {
  return (
    < View style={tw`flex-row justify-center w-full mt-3 flex-wrap`}>
      <TouchableOpacity style={tw`border border-gray-300 rounded-lg p-3 pt-1 pb-1 flex-row items-center mr-2  mb-2`}>
        <Image
          source={require("../../public/svgImages/facebook.svg")}
          style={tw`w-6 h-6`}
        />
        <Text style={tw`ml-2 text-gray-700 text-base`}>Facebook</Text>
      </TouchableOpacity>
      <TouchableOpacity style={tw`border border-gray-300 rounded-lg pr-3 pl-3 pt-2 pb-2 flex-row items-center  mb-2`}>
        <Image
          source={require("../../public/svgImages/google.svg")}
          style={tw`w-6 h-6`}
        />
        <Text style={tw`ml-2 text-gray-700 text-base`}>Google</Text>
      </TouchableOpacity>
    </View >
  );
};