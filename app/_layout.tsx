import { Stack } from 'expo-router';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { VerticalFooter } from '@/components/VerticalFooter';

export default function RootLayout() {
  return (
    <View style={styles.container}>
      {/* Vertical footer on the LEFT */}
      <VerticalFooter />
      
      {/* Main content area */}
      <View style={styles.content}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#111',
  },
  content: {
    flex: 1,
    backgroundColor: '#111',
  },
});