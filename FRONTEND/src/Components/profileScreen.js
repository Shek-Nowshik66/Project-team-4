import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import tw from 'twrnc';
import Header from "./Header";

const ProfileScreen = () => {
  const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(null);
  const [items, setItems] = useState([
    { label: "Most Visited Places", value: "most_visited" },
    { label: "Liked Places", value: "liked_places" },
    { label: "Contact Us", value: "contact_us" },
  ]);

  const mostVisitedPlaces = [
    { name: "Annavaram Temple" },
    { name: "Draksharamam Temple" },
    { name: "Papikondalu" },
  ];

  const likedPlaces = [
    { name: "Jangareddygudem Waterfalls" },
    { name: "Perupalem Beach" },
    { name: "Budha Park" },
  ];

  const renderPlaces = () => {
    const places = selectedValue === "most_visited" ? mostVisitedPlaces : likedPlaces;
    return places.map((place, index) => (
      <View key={index} style={tw`mb-4 items-center`}>
        <Text style={tw`text-lg font-semibold text-gray-800`}>{place.name}</Text>
      </View>
    ));
  };

  return (
    <View style={tw`flex-1 bg-gray-100 p-4`}>
        <Header title="Profile" style={[tw`text-2xl font-bold mb-4`, { fontFamily: 'sans-serif' }]}/>
      <View style={tw`flex-row items-center bg-white p-4 rounded-lg shadow-md`}>
        <View style={tw`flex-1`}>
          <Text style={tw`text-lg font-bold`}>Project Team 4</Text>
          <Text style={tw`text-gray-500`}>johndoe@example.com</Text>
          <Text style={tw`text-gray-500`}>Andhra Pradesh, India</Text>
        </View>
        <TouchableOpacity onPress={() => setOpen(!open)}>
          <Text style={tw`text-2xl font-bold`}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Dropdown Menu */}
      {open && (
        <DropDownPicker
          open={open}
          value={selectedValue}
          items={items}
          setOpen={setOpen}
          setValue={setSelectedValue}
          setItems={setItems}
          style={tw`mt-3 bg-white shadow-md`}
          dropDownContainerStyle={tw`bg-white`}
        />
      )}

      {/* Render Selected Places */}
      <ScrollView style={tw`mt-4`}>{renderPlaces()}</ScrollView>
    </View>
  );
};

export default ProfileScreen;