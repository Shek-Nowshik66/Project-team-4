import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function MoreOptions() {
  const navigation = useNavigation();

  return (
    <View>
      <Menu>
        <MenuTrigger>
          <Icon name="dots-vertical" size={24} color="black" />
        </MenuTrigger>
        <MenuOptions>
          <MenuOption onSelect={() => navigation.navigate('Profile')} text="Profile" />
          <MenuOption onSelect={() => navigation.navigate('Login')} text="Login" />
          <MenuOption onSelect={() => navigation.navigate('Logout')} text="Logout" />
          <MenuOption onSelect={() => navigation.navigate('Settings')} text="Settings" />
        </MenuOptions>
      </Menu>
    </View>
  );
}