import * as React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { createStaticNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

import Home from './screens/Home';
import Order from './screens/Order';
import Profile from './screens/Profile';
import Search from './screens/Search';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ResturantDetails from './screens/ResturantDetails';
const ORANGE = '#FF7F50';
const INACTIVE = '#9CA3AF';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

function TabIcon({
  focused,
  active,
  inactive,
}: {
  focused: boolean;
  active: IoniconName;
  inactive: IoniconName;
}) {
  return (
    <View style={[styles.iconCircle, focused && styles.iconCircleActive]}>
      <Ionicons
        name={focused ? active : inactive}
        color={focused ? '#fff' : INACTIVE}
        size={22}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: Platform.OS === 'ios' ? 28 : 20,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    borderTopWidth: 0,
    paddingTop: 8,
    paddingBottom: 8,
    elevation: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  tabBarItem: {
    paddingVertical: 4,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: ORANGE,
    shadowColor: ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
});
const Home_Stack=createNativeStackNavigator({
  screenOptions:{headerShown:false},
  screens:{
    HomeMain:Home,
    ResturantDetails:ResturantDetails,

  }
})

const tabs = createBottomTabNavigator({
  screenOptions: {
    headerShown: false,
    tabBarShowLabel: false,
    tabBarActiveTintColor: ORANGE,
    tabBarInactiveTintColor: INACTIVE,
    tabBarStyle: styles.tabBar,
    tabBarItemStyle: styles.tabBarItem,
  },
  screens: {
    Home: {
      screen: Home_Stack,
      options: {
        tabBarIcon: ({ focused }) => (
          <TabIcon focused={focused} active="home" inactive="home-outline" />
        ),
      },
    },
    Search: {
      screen: Search,
      options: {
        tabBarIcon: ({ focused }) => (
          <TabIcon focused={focused} active="search" inactive="search-outline" />
        ),
      },
    },
    Order: {
      screen: Order,
      options: {
        tabBarIcon: ({ focused }) => (
          <TabIcon
            focused={focused}
            active="receipt"
            inactive="receipt-outline"
          />
        ),
      },
    },
    Profile: {
      screen: Profile,
      options: {
        tabBarIcon: ({ focused }) => (
          <TabIcon focused={focused} active="person" inactive="person-outline" />
        ),
      },
    },
  },
});

const Navigation = createStaticNavigation(tabs);

export default function App() {
  return <Navigation />;
}
