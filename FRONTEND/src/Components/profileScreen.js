// import React, { useEffect, useState } from 'react';
// import { View, Text, Image, FlatList, ScrollView, ActivityIndicator } from 'react-native';
// import tw from 'twrnc';

// const ProfileScreen = () => {
//   const [places, setPlaces] = useState([]);
//   const [user, setUser] = useState(null); // Store user details
//   const [loading, setLoading] = useState(true);

//   // Fetch data from the API on component mount
//   useEffect(() => {
//     fetch('http://localhost:8000/api/locations')
//       .then((response) => response.json())
//       .then((data) => {
//         setPlaces(data.slice(0, 4)); // Show only 4 places
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error(error);
//         setLoading(false);
//       });

//     // Fetch user details
//     fetch('http://localhost:8000/api/user')
//       .then((response) => response.json())
//       .then((data) => setUser(data))
//       .catch((error) => console.error(error));
//   }, []);

//   if (loading) {
//     return (
//       <View style={tw`flex-1 justify-center items-center`}>
//         <ActivityIndicator size="large" color="#000" />
//         <Text style={tw`mt-2`}>Loading...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView style={tw`flex-1 bg-white px-4 pt-4`}>
//       {/* User Details Section */}
//       {user && (
//         <View style={tw`flex-row items-center mb-6`}>
//           <Image source={{ uri: user.profileImage }} style={tw`w-16 h-16 rounded-full`} />
//           <View style={tw`ml-4`}>
//             <Text style={tw`text-xl font-bold`}>{user.name}</Text>
//             <Text style={tw`text-gray-600`}>{user.email}</Text>
//           </View>
//         </View>
//       )}

//       <Text style={tw`text-2xl font-bold text-center mb-4`}>Top Attractions</Text>

//       <FlatList
//         data={places}
//         keyExtractor={(item, index) => index.toString()}
//         renderItem={({ item }) => (
//           <View style={tw`bg-gray-100 rounded-lg p-4 mb-4 shadow`}>
//             {item.images && item.images.length > 0 && (
//               <Image
//                 source={{ uri: item.images[0] }}
//                 style={tw`w-full h-48 rounded-lg mb-2`}
//               />
//             )}
//             <Text style={tw`text-xl font-bold mb-1`}>{item.placeName}</Text>
//             <Text style={tw`text-sm text-gray-500`}>{item.city}</Text>
//           </View>
//         )}
//       />
//     </ScrollView>
//   );
// };

// export default ProfileScreen;


import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import tw from 'twrnc';

const ProfileScreen = () => {
  const [places, setPlaces] = useState([]);
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/locations')
      .then((response) => response.json())
      .then((data) => {
        setPlaces(data.slice(0, 4)); 
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });

    fetch('http://localhost:8000/api/user')
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => console.error(error));
  }, []);

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={tw`mt-2`}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={tw`flex-1 bg-white px-4 pt-4`}>
      {user && (
        <View style={tw`flex-row items-center mb-6`}>
          <Image source={{ uri: user.profileImage }} style={tw`w-16 h-16 rounded-full`} />
          <View style={tw`ml-4`}>
            <Text style={tw`text-xl font-bold`}>{user.name}</Text>
            <Text style={tw`text-gray-600`}>{user.email}</Text>
          </View>
        </View>
      )}

      <Text style={tw`text-2xl font-bold text-center mb-4`}>Top Attractions</Text>

      <FlatList
        data={places}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={tw`flex:1,bg-gray-100 rounded-lg p-4 mb-4 shadow justifyContent:'center',alignItems:center`}>
            {item.images && item.images.length > 0 && (
              <Image
                source={{ uri: item.images[0] }}
                style={tw` h-50 w-50 alignSelf:'center' rounded-lg mb-2 `}
              />
            )}
            <Text style={tw`text-xl font-bold mb-1`}>{item.placeName}</Text>
            <Text style={tw`text-sm text-gray-500`}>{item.city}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default ProfileScreen;
