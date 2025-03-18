const interactWithAttraction = async (attractionId, action) => {
  try {
      const response = await fetch(`http://localhost:8000/attractions/${attractionId}/`, {
          method: 'PATCH',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${yourToken}`, // Include token if using authentication
          },
          body: JSON.stringify({ action }), // Send 'like' or 'dislike'
      });
      const data = await response.json();
    //   console.log('Updated Attraction:', data);
  } catch (error) {
      console.error('Error interacting with attraction:', error);
  }
};

const submitReview = async (attractionId, comment) => {
  try {
      const response = await fetch(`http://192.168.1.19:8000/reviews/`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${yourToken}`, // Include token if using authentication
          },
          body: JSON.stringify({ attraction: attractionId, comment }),
      });
      const data = await response.json();
    //   console.log('Submitted Review:', data);
  } catch (error) {
      console.error('Error submitting review:', error);
  }
};