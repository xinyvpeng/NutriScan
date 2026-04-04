import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const CardComponent = ({ children, style, onPress }) => {
  if (onPress) {
    return <TouchableOpacity style={style} onPress={onPress}>{children}</TouchableOpacity>;
  }
  return <View style={style}>{children}</View>;
};

CardComponent.Content = ({ children, style }) => <View style={style}>{children}</View>;
CardComponent.Actions = ({ children, style }) => <View style={style}>{children}</View>;
CardComponent.Cover = ({ children, style }) => <View style={style}>{children}</View>;
CardComponent.Title = ({ children, style }) => <View style={style}>{children}</View>;

export const Card = CardComponent;

export const Button = ({ children, onPress, mode, style }) => (
  <TouchableOpacity onPress={onPress} style={style}>
    <Text>{children}</Text>
  </TouchableOpacity>
);

export const IconButton = ({ icon, onPress, size, iconColor, style }) => (
  <TouchableOpacity onPress={onPress} style={style}>
    <Text>{icon}</Text>
  </TouchableOpacity>
);

export const Searchbar = ({ placeholder, onChangeText, value, style }) => (
  <View style={style}>
    <Text>{placeholder}</Text>
  </View>
);

export const SegmentedButtons = ({ buttons, value, onValueChange, style }) => (
  <View style={style}>
    {buttons.map(btn => (
      <TouchableOpacity key={btn.value} onPress={() => onValueChange(btn.value)}>
        <Text>{btn.label}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export const ProgressBar = ({ progress, color, style }) => (
  <View style={style}>
    <View style={{ width: `${progress * 100}%`, backgroundColor: color, height: 4 }} />
  </View>
);

export const Provider = ({ children }) => children;
export const DefaultTheme = {};
export const DarkTheme = {};
export const configureFonts = () => ({});
export const useTheme = () => ({});
export const Avatar = ({ children }) => children;
export const TextInput = ({ children }) => children;
const ListComponent = ({ children }) => children;
ListComponent.Icon = ({ icon, ...props }) => <Text>{icon}</Text>;
ListComponent.Item = ({ title, description, left, onPress, style }) => (
  <TouchableOpacity onPress={onPress} style={style}>
    <Text>{title}</Text>
    <Text>{description}</Text>
    {left && left({})}
  </TouchableOpacity>
);
export const List = ListComponent;
export const Switch = ({ children }) => children;