import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import tw from "twrnc";

const CommentBox = ({ commentId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Fetch existing reviews (comments)
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("http://192.168.170.172:8000/reviews/");
        const data = await response.json();

        // Filter reviews for this specific attraction
        const commentReviews = data.filter((review) => review.comment === commentId);
        setComments(commentReviews);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, [commentId]);

  // Submit new comment using your API
  const submitComment = async () => {
    if (!newComment.trim()) return;

    try {
      const response = await fetch(`http://192.168.170.172:8000/reviews/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${yourToken}`, // Replace with actual token
        },
        body: JSON.stringify({ comment: commentId, comment: newComment }),
      });

      if (response.ok) {
        const addedComment = await response.json();
        setComments([...comments, addedComment]); // Update comments list
        setNewComment(""); // Clear input
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  return (
    <View style={tw`mt-4 p-4 border-t border-gray-200`}>
      <Text style={tw`text-lg font-semibold text-gray-800 mb-2`}>Reviews:</Text>

      {/* Reviews List */}
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={tw`text-gray-700 p-2 bg-gray-100 rounded-lg my-1`}>• {item.comment}</Text>
        )}
      />

      {/* Input and Button */}
      <View style={tw`flex-row items-center mt-3`}>
        <TextInput
          style={tw`flex-1 border p-2 rounded-lg border-gray-300`}
          placeholder="Write a review..."
          value={newComment}
          onChangeText={setNewComment}
        />
        {/* onPress={submitComment} */}
        <TouchableOpacity  style={tw`bg-blue-500 p-2 rounded-lg ml-2`}>
          <Text style={tw`text-white font-bold`}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CommentBox;