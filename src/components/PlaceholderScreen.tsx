import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface PlaceholderScreenProps {
  title: string;
  subtitle: string;
}

const PlaceholderScreen: React.FC<PlaceholderScreenProps> = ({ title, subtitle }) => {
  return (
    <View style={styles.container}>
      <Text 
        style={styles.title}
        accessibilityRole="header"
        accessibilityLabel={title}
      >
        {title}
      </Text>
      <Text 
        accessibilityRole="text"
        accessibilityLabel={subtitle}
      >
        {subtitle}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default PlaceholderScreen;