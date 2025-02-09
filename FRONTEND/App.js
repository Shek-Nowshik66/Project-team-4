import { View, Text, TouchableOpacity } from "react-native";
import { styled } from "nativewind";

const StyledText = styled(Text);
const StyledView = styled(View);
const StyledButton = styled(TouchableOpacity);

export default function App() {
  return (
    <StyledView className="flex-1 items-center justify-center bg-gray-100">
      <StyledText className="text-xl font-bold text-blue-500">
        Hello, Tailwind in React Native!
      </StyledText>
      <StyledButton className="bg-blue-500 px-4 py-2 mt-4 rounded">
        <StyledText className="text-white font-semibold">Press Me</StyledText>
      </StyledButton>
    </StyledView>
  );
}
