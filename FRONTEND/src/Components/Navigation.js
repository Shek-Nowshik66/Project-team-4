// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import HomeScreen from './HomePage';
// import BlogScreen from './blogscreen';
// import ExploreScreen from './explore';
// import ProfileScreen from './profileScreen';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// <<<<<<< HEAD
// import { View, Image, Text } from 'react-native';
// =======
// import { View, Image, Text, useWindowDimensions } from 'react-native';
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
// import MoreOptions from './MoreOptions';

// const Tab = createBottomTabNavigator();

// function MyTabs() {
//   const { width } = useWindowDimensions(); // Get the screen width

//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ color, size }) => {
//           let iconName;

//           if (route.name === 'Home') {
//             iconName = 'home';
//           } else if (route.name === 'Blog') {
//             iconName = 'book';
//           } else if (route.name === 'Explore') {
//             iconName = 'earth';
//           } else if (route.name === 'Profile') {
//             iconName = 'account-circle';
//           }

//           return <Icon name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: '#42a5f5',
//         tabBarInactiveTintColor: 'gray',
//       })}
//     >
// <<<<<<< HEAD


// =======
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//       <Tab.Screen
//         name="Home"
//         component={HomeScreen}
//         options={{
// <<<<<<< HEAD
//           headerTitle: () => (
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <Text style={{ fontSize: 18, fontWeight: 'bold', marginRight: 550 }}>Home</Text>
//               <Image
//                 source={require("../../public/project-logo.jpg")}
//                 style={{ width: 100, height: 100, resizeMode: 'contain' }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'left',
// =======
//           headerLeft: () => (
//             <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
//               Home
//             </Text>
//           ),
//           headerTitle: () => (
//             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Image
//                 source={require('../../assets/project-logo.png')}
//                 style={{
//                   width: width > 768 ? 100 : 60, // Increased logo size
//                   height: width > 768 ? 100 : 60, // Increased logo size
//                   resizeMode: 'contain',
//                 }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'center',
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//           headerRight: () => (
//             <View style={{ marginRight: 15 }}>
//               <MoreOptions />
//             </View>
// <<<<<<< HEAD
//           )
//         }}
//       />

// =======
//           ),
//         }}
//       />
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//       <Tab.Screen
//         name="Blog"
//         component={BlogScreen}
//         options={{
// <<<<<<< HEAD
//           headerTitle: () => (
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <Text style={{ fontSize: 18, fontWeight: 'bold', marginRight: 550 }}>Blog</Text>
//               <Image
//                 source={require("../../public/project-logo.jpg")}
//                 style={{ width: 100, height: 100, resizeMode: 'contain' }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'left',
// =======
//           headerLeft: () => (
//             <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
//               Blog
//             </Text>
//           ),
//           headerTitle: () => (
//             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Image
//                 source={require('../../assets/project-logo.png')}
//                 style={{
//                   width: width > 768 ? 100 : 60, // Increased logo size
//                   height: width > 768 ? 100 : 60, // Increased logo size
//                   resizeMode: 'contain',
//                 }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'center',
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//           headerRight: () => (
//             <View style={{ marginRight: 15 }}>
//               <MoreOptions />
//             </View>
// <<<<<<< HEAD
//           )
// =======
//           ),
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//         }}
//       />
//       <Tab.Screen
//         name="Explore"
//         component={ExploreScreen}
//         options={{
// <<<<<<< HEAD
//           headerTitle: () => (
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <Text style={{ fontSize: 18, fontWeight: 'bold', marginRight: 550 }}>Explore</Text>
//               <Image
//                 source={require("../../public/project-logo.jpg")}
//                 style={{ width: 100, height: 100, resizeMode: 'contain' }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'left',
// =======
//           headerLeft: () => (
//             <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
//               Explore
//             </Text>
//           ),
//           headerTitle: () => (
//             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Image
//                 source={require('../../assets/project-logo.png')}
//                 style={{
//                   width: width > 768 ? 100 : 60, // Increased logo size
//                   height: width > 768 ? 100 : 60, // Increased logo size
//                   resizeMode: 'contain',
//                 }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'center',
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//           headerRight: () => (
//             <View style={{ marginRight: 15 }}>
//               <MoreOptions />
//             </View>
// <<<<<<< HEAD
//           )
// =======
//           ),
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//         }}
//       />
//       <Tab.Screen
//         name="Profile"
//         component={ProfileScreen}
//         options={{
// <<<<<<< HEAD
//           headerTitle: () => (
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//               <Text style={{ fontSize: 18, fontWeight: 'bold', marginRight: 550 }}>Profile</Text>
//               <Image
//                 source={require("../../public/project-logo.jpg")}
//                 style={{ width: 100, height: 100, resizeMode: 'contain' }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'left',
// =======
//           headerLeft: () => (
//             <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
//               Profile
//             </Text>
//           ),
//           headerTitle: () => (
//             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Image
//                 source={require('../../assets/project-logo.png')}
//                 style={{
//                   width: width > 768 ? 100 : 60, // Increased logo size
//                   height: width > 768 ? 100 : 60, // Increased logo size
//                   resizeMode: 'contain',
//                 }}
//               />
//             </View>
//           ),
//           headerTitleAlign: 'center',
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//           headerRight: () => (
//             <View style={{ marginRight: 15 }}>
//               <MoreOptions />
//             </View>
// <<<<<<< HEAD
//           )
// =======
//           ),
// >>>>>>> b6daa71722429c24006e3fead325459936d9730f
//         }}
//       />
//     </Tab.Navigator>
//   );
// }

// export default MyTabs;










import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomePage';
import BlogScreen from './blogscreen';
import ExploreScreen from './explore';
import ProfileScreen from './profileScreen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { View, Image, Text, useWindowDimensions } from 'react-native';
import MoreOptions from './MoreOptions';

const Tab = createBottomTabNavigator();

function MyTabs() {
  const { width } = useWindowDimensions(); // Get the screen width

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Blog') {
            iconName = 'book';
          } else if (route.name === 'Explore') {
            iconName = 'earth';
          } else if (route.name === 'Profile') {
            iconName = 'account-circle';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#42a5f5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: () => (
            <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
              Home
            </Text>
          ),
          headerTitle: () => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={require('../../assets/project-logo.png')}
                style={{
                  width: width > 768 ? 100 : 60, // Increased logo size
                  height: width > 768 ? 100 : 60, // Increased logo size
                  resizeMode: 'contain',
                }}
              />
            </View>
          ),
          headerTitleAlign: 'center',
          headerRight: () => (
            <View style={{ marginRight: 15 }}>
              <MoreOptions />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Blog"
        component={BlogScreen}
        options={{
          headerLeft: () => (
            <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
              Blog
            </Text>
          ),
          headerTitle: () => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={require('../../assets/project-logo.png')}
                style={{
                  width: width > 768 ? 100 : 60, // Increased logo size
                  height: width > 768 ? 100 : 60, // Increased logo size
                  resizeMode: 'contain',
                }}
              />
            </View>
          ),
          headerTitleAlign: 'center',
          headerRight: () => (
            <View style={{ marginRight: 15 }}>
              <MoreOptions />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          headerLeft: () => (
            <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
              Explore
            </Text>
          ),
          headerTitle: () => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={require('../../assets/project-logo.png')}
                style={{
                  width: width > 768 ? 100 : 60, // Increased logo size
                  height: width > 768 ? 100 : 60, // Increased logo size
                  resizeMode: 'contain',
                }}
              />
            </View>
          ),
          headerTitleAlign: 'center',
          headerRight: () => (
            <View style={{ marginRight: 15 }}>
              <MoreOptions />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerLeft: () => (
            <Text style={{ fontSize: width > 768 ? 24 : 18, fontWeight: 'bold', marginLeft: 15 }}>
              Profile
            </Text>
          ),
          headerTitle: () => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={require('../../assets/project-logo.png')}
                style={{
                  width: width > 768 ? 100 : 60, // Increased logo size
                  height: width > 768 ? 100 : 60, // Increased logo size
                  resizeMode: 'contain',
                }}
              />
            </View>
          ),
          headerTitleAlign: 'center',
          headerRight: () => (
            <View style={{ marginRight: 15 }}>
              <MoreOptions />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default MyTabs;