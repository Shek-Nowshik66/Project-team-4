// // import React, { useEffect, useState } from "react";
// // import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions, ImageBackground, Modal, Image, StyleSheet, FlatList, } from "react-native";
// // import axios from "axios";
// // import { useContext } from "react";
// // import LocationContext from "./LocationContext";
// // import tw from "twrnc";
// // import { useNavigation } from "@react-navigation/native";
// // import RNPickerSelect from "react-native-picker-select";
// // import { Ionicons } from "@expo/vector-icons";
// // import { MaterialCommunityIcons } from "@expo/vector-icons";
// // import LikeButton from "./LikeButton";
// // import CommentBox from "./CommentBox";

// // const HomeScreen = () => {
// //   const navigation = useNavigation();
// //   const { setDestination } = useContext(LocationContext);
// //   const [locations, setLocations] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [numColumns, setNumColumns] = useState(1);
// //   const [key, setKey] = useState(1);
// //   const [categorizedLocations, setCategorizedLocations] = useState([]);
// //   const [selectedDistrict, setSelectedDistrict] = useState(null);
// //   const [cities, setCities] = useState([]);
// //   const [modalVisible, setModalVisible] = useState(false);
// //   const [selectedPlace, setSelectedPlace] = useState(null);
// //   const defaultImage = require("../../assets/tourism.png");

// //   useEffect(() => {
// //     axios
// //       .get("http://192.168.139.229:8000/api/locations")
// //       .then((response) => {
// //         if (Array.isArray(response.data)) {
// //           setLocations(response.data);
// //           setCategorizedLocations(response.data);
// //           console.log(response.data)
// //           const uniqueCities = [
// //             ...new Set(response.data.map((location) => location.City || "Unknown")),
// //           ];
// //           setCities(uniqueCities);
// //         } else {
// //           setError("Invalid data format");
// //         }
// //         setLoading(false);
// //       })
// //       .catch((error) => {
// //         setError(error.message);
// //         setLoading(false);
// //       });
// //   }, []);

// //   useEffect(() => {
// //     const updateNumColumns = () => {
// //       const screenWidth = Dimensions.get("window").width;
// //       const newNumColumns = screenWidth >= 768 ? 3 : 1;
// //       setNumColumns(newNumColumns);
// //       setKey((prevKey) => prevKey + 1);
// //     };

// //     updateNumColumns();
// //     Dimensions.addEventListener("change", updateNumColumns);

// //     return () => {
// //       Dimensions.removeEventListener("change", updateNumColumns);
// //     };
// //   }, []);

// //   const handleMapPress = (item) => {
// //     navigation.navigate("MapScreen", {
// //       latitude: item?.Latitude,
// //       longitude: item?.Longitude,
// //     });
// //   };

// //   const categorizeByDistrict = (district) => {
// //     if (district === "No Categorize") {
// //       setCategorizedLocations(locations);
// //       setSelectedDistrict(null);
// //     } else {
// //       const categorized = locations.filter(
// //         (location) => location.City.toLowerCase() === district.toLowerCase()
// //       );
// //       setCategorizedLocations(categorized);
// //       setSelectedDistrict(district);
// //     }
// //   };

// //   const handleFavorite = async (item) => {
// //     try {
// //       const response = await axios.post("http://192.168.139.229:8000/api/favorite-places/", {
// //         placeId: item.id,
// //         placeName: item.placeName,
// //         city: item.City,
// //         images: item.images,
// //       });
// //       console.log("Added to favorites:", response.data);
// //     } catch (error) {
// //       console.error("Error adding to favorites:", error.response?.data || error.message);
// //     }
// //   };

// //   const handleImageClick = (item) => {
// //     setSelectedPlace(item);
// //     setModalVisible(true);
// //   };

// //   if (loading)
// //     return (
// //       <ActivityIndicator
// //         style={tw`flex-1 justify-center items-center`}
// //         size="large"
// //         color="#2563eb"
// //       />
// //     );
// //   if (error)
// //     return (
// //       <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>
// //         Error: {error}
// //       </Text>
// //     );

// //   return (
// //     <View style={tw`flex-1 bg-blue-100`}>
// //       <View style={tw`flex-row items-center p-4 justify-between`}>
// //         <Text style={tw`text-lg font-semibold`}>
// //           {selectedDistrict
// //             ? `District: ${selectedDistrict}`
// //             : "Select a District"}
// //         </Text>
// //         <RNPickerSelect
// //           onValueChange={(value) => categorizeByDistrict(value)}
// //           items={[
// //             { label: "No Categorize", value: "No Categorize" },
// //             ...cities.map((city) => ({ label: city, value: city })),
// //           ]}
// //           style={{
// //             inputIOS: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
// //             inputAndroid: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
// //           }}
// //           placeholder={{ label: "Select a District", value: null }}
// //         />
// //       </View>
// //       <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
// //         <View style={tw`flex-row flex-wrap justify-between`}>
// //           {categorizedLocations.map((item, index) => (
// //             <View
// //               key={item?.id ?? index}
// //               style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}
// //             >
// //               <TouchableOpacity onPress={() => handleImageClick(item)}>
// //                 <ImageBackground
// //                   source={
// //                     item?.images && item.images.length > 0
// //                       ? { uri: item.images[0] }
// //                       : defaultImage
// //                   }
// //                   style={tw`w-full h-40 rounded-lg overflow-hidden justify-end`}
// //                   imageStyle={tw`rounded-lg`}
// //                 >
// //                   <TouchableOpacity
// //                     style={tw`absolute top-2 right-2`}
// //                     onPress={() => handleFavorite(item)}
// //                   >
// //                     <Ionicons name="" size={24} color="white" />
// //                   </TouchableOpacity>
// //                   <View style={tw`bg-black bg-opacity-50 p-2`}>
// //                     <Text
// //                       style={[
// //                         tw`text-white text-lg font-bold`,
// //                         { fontFamily: "sans-serif" },
// //                       ]}
// //                     >
// //                       {item?.placeName ?? "Unknown"}
// //                     </Text>
// //                   </View>
// //                 </ImageBackground>
// //               </TouchableOpacity>
// //               <View>
// //               <Text style={tw`text-gray-600 text-center mt-2`}>📍 {item?.City ?? "N/A"}</Text>
// //               <View style={tw`flex-row justify-between items-center mt-2`}>
// //                 <LikeButton item={item} />
// //                 <TouchableOpacity onPress={() => handleMapPress(item)} style={tw`p-2`}>
// //                   <MaterialCommunityIcons name="map-marker-outline" size={24} color="black" />
// //                 </TouchableOpacity>
// //               </View>
// //               <CommentBox item={item} />
// //               </View>
// //             </View>
// //           ))}
// //         </View>
// //       </ScrollView>

// //       {selectedPlace && (
// //         <Modal
// //           visible={modalVisible}
// //           transparent={true}
// //           animationType="slide"
// //           onRequestClose={() => setModalVisible(false)}
// //         >
// //           <View style={styles.modalContainer}>
// //             <View style={styles.modalContent}>
// //               <Text style={styles.modalTitle}>
// //                 {selectedPlace.placeName ?? "Unknown"}
// //               </Text>
// //               <FlatList
// //                 data={selectedPlace.images}
// //                 keyExtractor={(item, index) => index.toString()}
// //                 horizontal
// //                 showsHorizontalScrollIndicator={false}
// //                 renderItem={({ item }) => (
// //                   <Image
// //                     source={{ uri: item }}
// //                     style={styles.carouselImage}
// //                   />
// //                 )}
// //               />
// //               <Text style={styles.modalDescription}>
// //                 {selectedPlace.famousFor ?? "No description available."}
// //               </Text>
// //               <TouchableOpacity
// //                 style={styles.closeButton}
// //                 onPress={() => setModalVisible(false)}
// //               >
// //                 <Text style={styles.closeButtonText}>Close</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //         </Modal>
// //       )}
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   modalContainer: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //     backgroundColor: "rgba(0, 0, 0, 0.5)",
// //   },
// //   modalContent: {
// //     width: "90%",
// //     backgroundColor: "white",
// //     borderRadius: 10,
// //     padding: 20,
// //     maxHeight: "80%",
// //   },
// //   modalTitle: {
// //     fontSize: 20,
// //     fontWeight: "bold",
// //     marginBottom: 10,
// //   },
// //   modalDescription: {
// //     fontSize: 16,
// //     marginBottom: 10,
// //   },
// //   carouselImage: {
// //     width: 200,
// //     height: 150,
// //     marginRight: 10,
// //     borderRadius: 10,
// //   },
// //   closeButton: {
// //     backgroundColor: "#2563eb",
// //     padding: 10,
// //     borderRadius: 5,
// //     alignItems: "center",
// //     marginTop: 10,
// //   },
// //   closeButtonText: {
// //     color: "white",
// //     fontWeight: "bold",
// //   },
// // });

// // export default HomeScreen;



// import React, { useEffect, useState } from "react";
// import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions, ImageBackground, Modal, Image, StyleSheet, FlatList, } from "react-native";
// import axios from "axios";
// import { useContext } from "react";
// import LocationContext from "./LocationContext";
// import tw from "twrnc";
// import { useNavigation } from "@react-navigation/native";
// import RNPickerSelect from "react-native-picker-select";
// import { Ionicons } from "@expo/vector-icons";
// import LikeButton from "./LikeButton";
// import CommentBox from "./CommentBox";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { MaterialCommunityIcons } from "@expo/vector-icons";

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const { setDestination } = useContext(LocationContext);
//   const [locations, setLocations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [numColumns, setNumColumns] = useState(1);
//   const [key, setKey] = useState(1);
//   const [categorizedLocations, setCategorizedLocations] = useState([]);
//   const [selectedDistrict, setSelectedDistrict] = useState(null);
//   const [cities, setCities] = useState([]);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [selectedPlace, setSelectedPlace] = useState(null);
//   const defaultImage = require("../../assets/tourism.png");

//   useEffect(() => {
//     axios
//       .get("http://Localhost:8000/api/locations")
//       .get("http://Localhost:8000/api/locations")
//       .then((response) => {
//         if (Array.isArray(response.data)) {
//           setLocations(response.data);
//           setCategorizedLocations(response.data);
//           console.log(response.data)
//           const uniqueCities = [
//             ...new Set(response.data.map((location) => location.City || "Unknown")),
//           ];
//           setCities(uniqueCities);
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



//   const handleMapPress = (item) => {
//     if (item?.Latitude && item?.Longitude) {
//       setDestination({ latitude: item.Latitude, longitude: item.Longitude });
//       navigation.navigate("MapScreen");
//     } else {
//       console.warn("Missing latitude/longitude for this place.");
//     }
//     if (item?.Latitude && item?.Longitude) {
//       setDestination({ latitude: item.Latitude, longitude: item.Longitude });
//       navigation.navigate("MapScreen");
//     } else {
//       console.warn("Missing latitude/longitude for this place.");
//     }
//   };

//   const categorizeByDistrict = (district) => {
//     if (district === "No Categorize") {
//       setCategorizedLocations(locations);
//       setSelectedDistrict(null);
//     } else {
//       const categorized = locations.filter(
//         (location) => location.City.toLowerCase() === district.toLowerCase()
//       );
//       setCategorizedLocations(categorized);
//       setSelectedDistrict(district);
//     }
//   };

//   const handleFavorite = async (item) => {
//     try {
//       const response = await axios.post("http://192.168.170.172:8000/api/favorite-places/", {
//       const response = await axios.post("http://192.168.170.172:8000/api/favorite-places/", {
//         placeId: item.id,
//         placeName: item.placeName,
//         city: item.City,
//         images: item.images,
//       });
//       console.log("Added to favorites:", response.data);
//     } catch (error) {
//       console.error("Error adding to favorites:", error.response?.data || error.message);
//     }
//   };

//   const handleImageClick = (item) => {
//     setSelectedPlace(item);
//     setModalVisible(true);
//   };

//   if (loading)
//     return (
//       <ActivityIndicator
//         style={tw`flex-1 justify-center items-center`}
//         size="large"
//         color="#2563eb"
//       />
//     );
//   if (error)
//     return (
//       <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>
//         Error: {error}
//       </Text>
//     );

//   return (
//     <View style={tw`flex-1 bg-blue-100`}>
//       <View style={tw`flex-row items-center p-4 justify-between`}>
//         <Text style={tw`text-lg font-semibold`}>
//           {selectedDistrict ? `${selectedDistrict}` : "Select a District"} </Text>
//           {selectedDistrict ? `${selectedDistrict}` : "Select a District"} </Text>
//         <RNPickerSelect
//           onValueChange={(value) => categorizeByDistrict(value)}
//           items={[
//             { label: "No Categorize", value: "No Categorize" },
//             ...cities.map((city) => ({ label: city, value: city })),
//           ]}
//           style={{
//             inputIOS: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
//             inputAndroid: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
//           }}
//           placeholder={{ label: "Select a District", value: null }}
//         />
//       </View>
//       <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
//         <View style={tw`flex-row flex-wrap justify-between`}>
//           {categorizedLocations.map((item, index) => (
//             <View
//               key={item?.id ?? index}
//               style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}
//             >
//               <TouchableOpacity onPress={() => handleImageClick(item)}>
//                 <ImageBackground
//                   source={
//                     item?.images && item.images.length > 0
//                       ? { uri: item.images[0] }
//                       : defaultImage
//                   }
//                   style={tw`w-full h-40 rounded-lg overflow-hidden justify-end`}
//                   imageStyle={tw`rounded-lg`}
//                 >
//                   <TouchableOpacity
//                     style={tw`absolute top-2 right-2`}
//                     onPress={() => handleFavorite(item)}
//                   >
//                     <Ionicons name="heart-outline" size={24} color="white" />
//                     <Ionicons name="heart-outline" size={24} color="white" />
//                   </TouchableOpacity>
//                   <View style={tw`bg-black bg-opacity-50 p-2`}>
//                     <Text
//                       style={[
//                         tw`text-white text-lg font-bold`,
//                         { fontFamily: "sans-serif" },
//                       ]}
//                     >
//                       {item?.placeName ?? "Unknown"}
//                     </Text>
//                   </View>
//                 </ImageBackground>
//               </TouchableOpacity>
//               <View>
//                 <Text style={tw`text-gray-600 text-center mt-2`}>
//                   📍 {item?.City ?? "N/A"}
//                 </Text>
//                 <View style={tw`flex-row justify-between items-center mt-2`}>
//                   <LikeButton item={item} />
//                   <TouchableOpacity onPress={() => handleMapPress(item)} style={tw`p-2`}>
//                     <MaterialCommunityIcons name="map-marker-outline" size={24} color="black" />
//                   </TouchableOpacity>
//                 </View>
//                 <CommentBox item={item} />
//                 <Text style={tw`text-gray-600 text-center mt-2`}>
//                   📍 {item?.City ?? "N/A"}
//                 </Text>
//                 <View style={tw`flex-row justify-between items-center mt-2`}>
//                   <LikeButton item={item} />
//                   <TouchableOpacity onPress={() => handleMapPress(item)} style={tw`p-2`}>
//                     <MaterialCommunityIcons name="map-marker-outline" size={24} color="black" />
//                   </TouchableOpacity>
//                 </View>
//                 <CommentBox item={item} />
//               </View>
//             </View>
//           ))}
//         </View>
//       </ScrollView>

//       {selectedPlace && (
//         <Modal
//           visible={modalVisible}
//           transparent={true}
//           animationType="slide"
//           onRequestClose={() => setModalVisible(false)}
//         >
//           <View style={styles.modalContainer}>
//             <View style={styles.modalContent}>
//               <Text style={styles.modalTitle}>
//                 {selectedPlace.placeName ?? "Unknown"}
//               </Text>
//               <FlatList
//                 data={selectedPlace.images}
//                 keyExtractor={(item, index) => index.toString()}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 renderItem={({ item }) => (
//                   <Image
//                     source={{ uri: item }}
//                     style={styles.carouselImage}
//                   />
//                 )}
//               />
//               <Text style={styles.modalDescription}>
//                 {selectedPlace.famousFor ?? "No description available."}
//               </Text>
//               <TouchableOpacity
//                 style={styles.closeButton}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <Text style={styles.closeButtonText}>Close</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   modalContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//   },
//   modalContent: {
//     width: "90%",
//     backgroundColor: "white",
//     borderRadius: 10,
//     padding: 20,
//     maxHeight: "80%",
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 10,
//   },
//   modalDescription: {
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   carouselImage: {
//     width: 200,
//     height: 150,
//     marginRight: 10,
//     borderRadius: 10,
//   },
//   closeButton: {
//     backgroundColor: "#2563eb",
//     padding: 10,
//     borderRadius: 5,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   closeButtonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });

// export default HomeScreen;



import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity, Dimensions, ImageBackground, Modal, Image, StyleSheet, FlatList, } from "react-native";
import axios from "axios";
import { useContext } from "react";
import LocationContext from "./LocationContext";
import tw from "twrnc";
import { useNavigation } from "@react-navigation/native";
import RNPickerSelect from "react-native-picker-select";
import { Ionicons } from "@expo/vector-icons";
import LikeButton from "./LikeButton";
// import CommentBox from "./CommentBox";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const HomeScreen = () => {
  const navigation = useNavigation();
  const { setDestination } = useContext(LocationContext);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [numColumns, setNumColumns] = useState(1);
  const [key, setKey] = useState(1);
  const [categorizedLocations, setCategorizedLocations] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [cities, setCities] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const defaultImage = require("../../assets/tourism.png");

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/locations")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setLocations(response.data);
          setCategorizedLocations(response.data);
          console.log(response.data)
          const uniqueCities = [
            ...new Set(response.data.map((location) => location.City || "Unknown")),
          ];
          setCities(uniqueCities);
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


  const handleMapPress = (item) => {
    if (item?.Latitude && item?.Longitude) {
      setDestination({ latitude: item.Latitude, longitude: item.Longitude });
      navigation.navigate("MapScreen");
    } else {
      console.warn("Missing latitude/longitude for this place.");
    }
  };

  const categorizeByDistrict = (district) => {
    if (district === "No Categorize") {
      setCategorizedLocations(locations);
      setSelectedDistrict(null);
    } else {
      const categorized = locations.filter(
        (location) => location.City.toLowerCase() === district.toLowerCase()
      );
      setCategorizedLocations(categorized);
      setSelectedDistrict(district);
    }
  };

  const handleFavorite = async (item) => {
    try {
      const response = await axios.post("http://localhost:8000/api/favorite-places/", {
        placeId: item.id,
        placeName: item.placeName,
        city: item.City,
        images: item.images,
      });
      console.log("Added to favorites:", response.data);
    } catch (error) {
      console.error("Error adding to favorites:", error.response?.data || error.message);
    }
  };

  const handleImageClick = (item) => {
    setSelectedPlace(item);
    setModalVisible(true);
  };

  if (loading)
    return (
      <ActivityIndicator
        style={tw`flex-1 justify-center items-center`}
        size="large"
        color="#2563eb"
      />
    );
  if (error)
    return (
      <Text style={tw`text-red-500 text-center mt-4 text-lg font-semibold`}>
        Error: {error}
      </Text>
    );

  return (
    <View style={tw`flex-1 bg-blue-100`}>
      <View style={tw`flex-row items-center p-4 justify-between`}>
        <Text style={tw`text-lg font-semibold`}>
          {selectedDistrict ? `${selectedDistrict}` : "Select a District"} </Text>
        <RNPickerSelect
          onValueChange={(value) => categorizeByDistrict(value)}
          items={[
            { label: "No Categorize", value: "No Categorize" },
            ...cities.map((city) => ({ label: city, value: city })),
          ]}
          style={{
            inputIOS: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
            inputAndroid: tw`bg-white p-2 rounded-lg shadow-md border border-gray-300`,
          }}
          placeholder={{ label: "Select a District", value: null }}
        />
      </View>
      <ScrollView contentContainerStyle={tw`p-4`} style={tw`flex-1`}>
        <View style={tw`flex-row flex-wrap justify-between`}>
          {categorizedLocations.map((item, index) => (
            <View
              key={item?.id ?? index}
              style={tw`${numColumns === 3 ? "w-[30%]" : "w-full"} bg-white p-6 my-2 rounded-xl shadow-lg border border-gray-200`}
            >
              <TouchableOpacity onPress={() => handleImageClick(item)}>
                <ImageBackground
                  source={
                    item?.images && item.images.length > 0
                      ? { uri: item.images[0] }
                      : defaultImage
                  }
                  style={tw`w-full h-40 rounded-lg overflow-hidden justify-end`}
                  imageStyle={tw`rounded-lg`}
                >
                  <TouchableOpacity
                    style={tw`absolute top-2 right-2`}
                    onPress={() => handleFavorite(item)}
                  >
                    <Ionicons name="heart-outline" size={24} color="white" />
                  </TouchableOpacity>
                  <View style={tw`bg-black bg-opacity-50 p-2`}>
                    <Text
                      style={[
                        tw`text-white text-lg font-bold`,
                        { fontFamily: "sans-serif" },
                      ]}
                    >
                      {item?.placeName ?? "Unknown"}
                    </Text>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
              <View>
                <Text style={tw`text-gray-600 text-center mt-2`}>
                  📍 {item?.City ?? "N/A"}
                </Text>
                <View style={tw`flex-row justify-between items-center mt-2`}>
                  <LikeButton item={item} />
                  <TouchableOpacity onPress={() => handleMapPress(item)} style={tw`p-2`}>
                    <MaterialCommunityIcons name="map-marker-outline" size={24} color="black" />
                  </TouchableOpacity>
                </View>
                {/* <CommentBox item={item} /> */}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {selectedPlace && (
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {selectedPlace.placeName ?? "Unknown"}
              </Text>
              <FlatList
                data={selectedPlace.images}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  <Image
                    source={{ uri: item }}
                    style={styles.carouselImage}
                  />
                )}
              />
              <Text style={styles.modalDescription}>
                {selectedPlace.famousFor ?? "No description available."}
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 16,
    marginBottom: 10,
  },
  carouselImage: {
    width: 200,
    height: 150,
    marginRight: 10,
    borderRadius: 10,
  },
  closeButton: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  closeButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default HomeScreen;