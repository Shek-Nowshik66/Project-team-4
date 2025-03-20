import React, { useState, useEffect } from "react";
import { TouchableOpacity, Text, View, ActivityIndicator } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import tw from "twrnc";

const LikeButton = ({ attractionId }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch the like count and user's interaction status when the component mounts
  // useEffect(() => {
  //   const fetchLikeCount = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('userToken');
  //       if (token) {
  //         const response = await fetch(`http://192.168.1.224:8000/api/attractions/${attractionId}/like-count/`, {
  //           method: "GET",
  //           headers: {
  //             "Authorization": `Bearer ${token}`,
  //           },
  //         });

  //         if (response.ok) {
  //           const data = await response.json();
  //           setLikes(data.likes);
  //           setIsLiked(data.liked); // Set the liked state based on the response
  //         } else {
  //           console.error("Failed to fetch like count");
  //         }
  //       }
  //     } catch (error) {
  //       console.error("Error fetching like count:", error);
  //     }
  //   };

  //   fetchLikeCount();
  // }, [attractionId]);

  // Handle like/dislike interaction
  const interactWithAttraction = async (action) => {
    if (!attractionId) {
      console.error("Attraction ID is undefined");
      return;
    }

    setLoading(true); // Set loading state
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        const response = await fetch(`http://192.168.1.224:8000/api/attractions/1/set-like/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({ action }), // Send the action in the body
        });

        if (!response.ok) {
          const errorData = await response.text();
          console.error("Error response:", errorData);
          throw new Error(`Error: ${errorData}`);
        }

        const data = await response.json();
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
    <View style={tw`flex-row items-center mt-2`}>
      <TouchableOpacity
        onPress={() => interactWithAttraction(isLiked ? "like" : "dislike")}
        disabled={loading} // Disable button while loading
      >
        <Text style={tw`${isLiked ? "text-red-500" : "text-gray-400"} text-xl`}>
          {isLiked ? "❤️" : "🤍"} {/* Heart icon changes on like */}
        </Text>
      </TouchableOpacity>
      <Text style={tw`ml-2 text-gray-700 text-lg`}>{likes}</Text>
      {loading && <ActivityIndicator style={tw`ml-2`} size="small" color="#0000ff" />} {/* Loading indicator */}
    </View>
  );
};

export default LikeButton;