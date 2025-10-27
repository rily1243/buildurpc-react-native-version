// components/VerticalFooter.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, usePathname } from 'expo-router';

export function VerticalFooter() {
  const pathname = usePathname();

  const footerItems = [
    { name: 'BuildUrPc.org', href: '/assembly' },
    { name: 'Shop', href: '/shop' },
    { name: 'Home', href: '/assembly' },
    { name: 'Assembly', href: '/assembly' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <View style={styles.footerContainer}>
      {footerItems.map((item) => {
        const isActive = pathname === item.href;
        
        return (
        
            <TouchableOpacity style={[
              styles.tabItem,
              isActive && styles.activeTab
            ]}>
              <Text style={[
                styles.footerTags,
                isActive && styles.activeFooterTags
              ]}>
                {item.name}
              </Text>
            </TouchableOpacity>
        
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row', // Horizontal row at the bottom
    justifyContent: 'space-around', // Evenly space items
    alignItems: 'center',
    backgroundColor: '#000000',
    width: '100%', // Full width
    paddingVertical: 16,
    paddingHorizontal: 15,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: 'rgba(91, 91, 250, 0.15)',
  },
  footerTags: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  activeFooterTags: {
    color: 'rgb(91, 91, 250)',
    fontWeight: 'bold',
  },
});