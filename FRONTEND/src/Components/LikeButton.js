import React, { useState } from "react";
import { TouchableOpacity, Text } from "react-native";
import tw from "twrnc";

const LikeButton = ({ attractionId }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  const interactWithAttraction = async (action) => {
    try {
      const response = await fetch(`http://192.168.170.172:8000/attractions/${attractionId}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization":` Bearer ${attractionId}`, // Replace with actual token
        },
        body: JSON.stringify({ action }),
      });
      const data = await response.json();
      console.log("Updated Attraction:", data);

      if (action === "like") {
        setLikes(likes + 1);
        setIsLiked(true);
      } else {
        setLikes(likes > 0 ? likes - 1 : 0);
        setIsLiked(false);
      }
    } catch (error) {
      console.error("Error interacting with attraction:", error);
    }
  };

  return (
    <TouchableOpacity
      onPress={() => interactWithAttraction(isLiked ? "dislike" : "like")}
      style={tw`flex-row items-center mt-2`}
    >
      <Text style={tw`${isLiked ? "text-red-500" : "text-gray-400"} text-xl`}>
        {isLiked ? "❤️" : "🤍"} {/* Heart icon changes on like */}
      </Text>
      <Text style={tw`ml-2 text-gray-700 text-lg`}>{likes}</Text>
    </TouchableOpacity>
  );
};

export default LikeButton;