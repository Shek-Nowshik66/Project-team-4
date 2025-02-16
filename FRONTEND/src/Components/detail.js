import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';

const Detail = () => {

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/locations/');
        console.log(response.data);
      } catch (err) {
        console.error("Error fetching tours:", err);
      }
    };

    fetchTours();
  }, []);

  return (
    <>
    </>
  );
};

export default Detail;