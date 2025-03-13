import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomePage';
import BlogScreen from './blogscreen';
import ExploreScreen from './explore';
import ProfileScreen from './profileScreen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { View } from 'react-native';
import MoreOptions from './MoreOptions';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home'; // Icon for home
          } else if (route.name === 'Blog') {
            iconName = 'book'; // Icon for blog
          } else if (route.name === 'Explore') {
            iconName = 'earth'; // Icon for explore
          } else if (route.name === 'Profile') {
            iconName = "account-circle";
          }

          // Return the icon
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#42a5f5',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{
        headerTitle: "Home", headerRight: () => (
          <View style={{ marginRight: 15 }}>
            <MoreOptions/>
          </View>
        )
      }} />
      <Tab.Screen name="Blog" component={BlogScreen} options={{
        headerTitle: "Blog", headerRight: () => (
          <View style={{ marginRight: 15 }}>
          <MoreOptions/>
          </View>
        )
      }} />
      <Tab.Screen name="Explore" component={ExploreScreen} options={{
        headerTitle: "Explore", headerRight: () => (
          <View style={{ marginRight: 15 }}>
           <MoreOptions/>
          </View>
        )
      }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{
        headerTitle: "Profile", headerRight: () => (
          <View style={{ marginRight: 15 }}>
            <MoreOptions/>
          </View>
        )
      }} />
    </Tab.Navigator>
  );
}

export default MyTabs;