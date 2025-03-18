import React, { useState } from "react";
import { TouchableOpacity, Text } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import tw from "twrnc";

const LikeButton = ({ attractionId }) => {
  console.log(attractionId)
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [loading, setLoading] = useState(false);

  console.log("Attraction ID:", attractionId); // Log the attraction ID

  const interactWithAttraction = async (action) => {
    if (!attractionId) {
      console.error("Attraction ID is undefined");
      return; // Exit the function if attractionId is not defined
    }

    setLoading(true); // Set loading state
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token !== null) {
        const response = await fetch(`http://192.168.170.172:8000/attractions/${attractionId}/`, {
          method: "PATCH", // Use PATCH for updating
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({ action }), // Send the action in the body
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(`Error: ${errorData.message || 'Failed to update attraction'}`);
        }

        const data = await response.json();
        console.log("Updated Attraction:", data);

        // Update local state based on the action
        setLikes(data.likes); // Update likes from response
        setIsLiked(action === "like"); // Set isLiked based on action
      } else {
        console.log('No user token found');
      }
    } catch (error) {
      console.error("Error interacting with attraction:", error.message);
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    <TouchableOpacity
      onPress={() => interactWithAttraction(isLiked ? "dislike" : "like")}
      style={tw`flex-row items-center mt-2`}
      disabled={loading} // Disable button while loading
    >
      <Text style={tw`${isLiked ? "text-red-500" : "text-gray-400"} text-xl`}>
        {isLiked ? "❤️" : "🤍"} {/* Heart icon changes on like */}
      </Text>
      <Text style={tw`ml-2 text-gray-700 text-lg`}>{likes}</Text>
      {loading && <Text style={tw`ml-2 text-gray-500`}>Loading...</Text>} {/* Optional loading text */}
    </TouchableOpacity>
  );
};

export default LikeButton;