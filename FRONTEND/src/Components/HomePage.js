
// import React, { useEffect, useState } from "react";
// import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions } from "react-native";
// import axios from "axios";
// import { useContext } from "react";
// import LocationContext from "./LocationContext";
// import tw from "twrnc";
// import { useNavigation } from "@react-navigation/native";
// import Header from "./Header";
// // import Attraction from "./likes";

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const { setDestination } = useContext(LocationContext);
//   const [locations, setLocations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [numColumns, setNumColumns] = useState(2);
//   const [key, setKey] = useState(1);

//   useEffect(() => {
//     axios.get("http://localhost:8000/api/locations") 
//       .then((response) => {
//         if (Array.isArray(response.data)) {
//           setLocations(response.data);
//         } else {
//           setError("Invalid data format");
//         }
//         setLoading(false);
//       })
//       .catch((error) => {
//         setError(error.message);
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     const updateNumColumns = () => {
//       const screenWidth = Dimensions.get("window").width;
//       const newNumColumns = screenWidth >= 768 ? 3 : 1;
//       setNumColumns(newNumColumns);
//       setKey((prevKey) => prevKey + 1);
//     };

//     updateNumColumns();
//     Dimensions.addEventListener("change", updateNumColumns);

//     return () => {
//       Dimensions.removeEventListener("change", updateNumColumns);
//     };
//   }, []);

//   if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
//   if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

//   return (
//     <View style={tw`flex-1 bg-blue-100`}>
//       <Header title="Locations" style={tw`text-2xl font-bold text-center text-gray-800 my-4`} />
//       <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
//         <View style={tw`flex-row flex-wrap justify-between`}>
//           {locations.map((item, index) => (
//             <View key={item?.id ?? index} style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
//               <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
//               <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
//               <TouchableOpacity
//                 onPress={() => {
//                   const newDestination = { Latitude: item?.Latitude, Longitude: item?.Longitude }; 
//                   console.log("Setting Destination:", newDestination);
//                   setDestination(newDestination);
//                   navigation.navigate("MapScreen");
//                 }}
//               >
//                 <Text style={tw`text-blue-500 text-center mt-2 font-bold`}>Map</Text>
//               </TouchableOpacity>
//             </View>
//           ))}
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default HomeScreen;



// import React, { useEffect, useState } from "react";
// import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions } from "react-native";
// import axios from "axios";
// import { useContext } from "react";
// import LocationContext from "./LocationContext";
// import tw from "twrnc";
// import { useNavigation } from "@react-navigation/native";
// import Header from "./Header";
// import LikeButton from "./LikeButton"; // Import LikeButton

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const { setDestination } = useContext(LocationContext);
//   const [locations, setLocations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [numColumns, setNumColumns] = useState(2);
//   const [key, setKey] = useState(1);

//   useEffect(() => {
//     axios.get("http://localhost:8000/api/locations")
//       .then((response) => {
//         if (Array.isArray(response.data)) {
//           setLocations(response.data);
//         } else {
//           setError("Invalid data format");
//         }
//         setLoading(false);
//       })
//       .catch((error) => {
//         setError(error.message);
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     const updateNumColumns = () => {
//       const screenWidth = Dimensions.get("window").width;
//       const newNumColumns = screenWidth >= 768 ? 3 : 1;
//       setNumColumns(newNumColumns);
//       setKey((prevKey) => prevKey + 1);
//     };

//     updateNumColumns();
//     Dimensions.addEventListener("change", updateNumColumns);

//     return () => {
//       Dimensions.removeEventListener("change", updateNumColumns);
//     };
//   }, []);

//   if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
//   if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

//   return (
//     <View style={tw`flex-1 bg-blue-100`}>
//       <Header title="Locations" style={tw`text-2xl font-bold text-center text-gray-800 my-4`} />
//       <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
//         <View style={tw`flex-row flex-wrap justify-between`}>
//           {locations.map((item, index) => (
//             <View key={item?.id ?? index} style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
//               <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
//               <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
//               {/* Like Button */}
//               <LikeButton attractionId={item?.id} />

//               <TouchableOpacity
//                 onPress={() => {
//                   const newDestination = { Latitude: item?.Latitude, Longitude: item?.Longitude };
//                   console.log("Setting Destination:", newDestination);
//                   setDestination(newDestination);
//                   navigation.navigate("MapScreen");
//                 }}
//               >
//                 <Text style={tw`text-blue-500 text-center mt-2 font-bold`}>Map</Text>
//               </TouchableOpacity>
//             </View>
//           ))}
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default HomeScreen;



import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import axios from "axios";
import { useContext } from "react";
import LocationContext from "./LocationContext";
import tw from "twrnc";
import { useNavigation } from "@react-navigation/native";
import Header from "./Header";
import LikeButton from "./LikeButton";
import CommentBox from "./CommentBox"; // Import CommentBox

const HomeScreen = () => {
  const navigation = useNavigation();
  const { setDestination } = useContext(LocationContext);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [numColumns, setNumColumns] = useState(2);
  const [key, setKey] = useState(1);

  useEffect(() => {
    axios.get("http://localhost:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setLocations(response.data);
        } else {
          setError("Invalid data format");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const updateNumColumns = () => {
      const screenWidth = Dimensions.get("window").width;
      const newNumColumns = screenWidth >= 768 ? 3 : 1;
      setNumColumns(newNumColumns);
      setKey((prevKey) => prevKey + 1);
    };

    updateNumColumns();
    Dimensions.addEventListener("change", updateNumColumns);

    return () => {
      Dimensions.removeEventListener("change", updateNumColumns);
    };
  }, []);

  if (loading) return <ActivityIndicator style={tw`flex-1 justify-center items-center`} size="large" color="#2563eb" />;
  if (error) return <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>Error: {error}</Text>;

  return (
    <View style={tw`flex-1 bg-blue-100`}>
      <Header title="Locations" style={tw`text-2xl font-bold text-center text-gray-800 my-4`} />
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-between`}>
          {locations.map((item, index) => (
            <View key={item?.id ?? index} style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}>
              <Text style={tw`text-lg font-semibold text-gray-900 text-center mb-2`}>{item?.placeName ?? "Unknown"}</Text>
              <Text style={tw`text-gray-600 text-center`}>📍 {item?.City ?? "N/A"}</Text>
              {/* Like Button */}
              <LikeButton attractionId={item?.id} />

              {/* Comment Box */}
              <CommentBox attractionId={item?.id} />

              <TouchableOpacity
                onPress={() => {
                  const newDestination = { Latitude: item?.Latitude, Longitude: item?.Longitude };
                  console.log("Setting Destination:", newDestination);
                  setDestination(newDestination);
                  navigation.navigate("MapScreen");
                }}
              >
                <Text style={tw`text-blue-500 text-center mt-2 font-bold`}>Map</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;