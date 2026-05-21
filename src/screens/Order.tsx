/**
 * MyOrdersScreen.jsx
 * React Native UI based on the provided design
 * Works with: React Native CLI / Expo
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
type Order = {
  id: string;
  category: string;
  name: string;
  price: string;
  items: string;
  orderId: string;
  image: string;
};

const orders: Order[] = [
  {
    id: '1',
    category: 'Food',
    name: 'Pizza Hut',
    price: '$35.25',
    items: '03 Items',
    orderId: '#162432',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400',
  },
  {
    id: '2',
    category: 'Drink',
    name: 'McDonald',
    price: '$40.15',
    items: '02 Items',
    orderId: '#242432',
    image:
      'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=400',
  },
  {
    id: '3',
    category: 'Drink',
    name: 'Starbucks',
    price: '$10.20',
    items: '01 Items',
    orderId: '#240112',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400',
  },
];

const MyOrdersScreen = () => {
  const [activeTab, setActiveTab] = useState('Ongoing');

  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <Text style={styles.category}>{item.category}</Text>

      <View style={styles.row}>
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{item.price}</Text>
            <Text style={styles.separator}>|</Text>
            <Text style={styles.items}>{item.items}</Text>
          </View>
        </View>

        <Text style={styles.orderId}>{item.orderId}</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.trackBtn}>
          <Text style={styles.trackText}>Track Order</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          <Text style={styles.iconText}>{'‹'}</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Orders</Text>

        <TouchableOpacity style={styles.iconBtn}>
          <Text style={styles.iconText}>•••</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('Ongoing')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Ongoing' && styles.activeTabText,
            ]}
          >
            Ongoing
          </Text>

          {activeTab === 'Ongoing' && <View style={styles.activeLine} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('History')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'History' && styles.activeTabText,
            ]}
          >
            History
          </Text>

          {activeTab === 'History' && <View style={styles.activeLine} />}
        </TouchableOpacity>
      </View>

      {/* Orders */}
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </SafeAreaView>
  );
};

export default MyOrdersScreen;

const PRIMARY = '#FF7F50';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 22,
    paddingTop: 10,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 25,
  },

  iconBtn: {
    width: 35,
    height: 35,
    borderRadius: 21,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconText: {
    fontSize: 18,
    color: '#222',
    fontWeight: '600',
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },

  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 12,
    position: 'relative',
  },

  tabText: {
    fontSize: 16,
    color: '#B0B0B0',
    fontWeight: '500',
  },

  activeTabText: {
    color: PRIMARY,
    fontWeight: '700',
  },

  activeLine: {
    position: 'absolute',
    bottom: -1,
    width: '100%',
    height: 2.5,
    backgroundColor: PRIMARY,
    borderRadius: 10,
  },

  card: {
    marginBottom: 28,
  },

  category: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 62,
    height: 62,
    borderRadius: 14,
  },

  details: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 8,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },

  separator: {
    marginHorizontal: 10,
    color: '#C7C7C7',
    fontSize: 16,
  },

  items: {
    fontSize: 15,
    color: '#8F8F8F',
  },

  orderId: {
    fontSize: 16,
    color: '#8E8EA9',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },

  trackBtn: {
    flex: 0.47,
    backgroundColor: PRIMARY,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  trackText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  cancelBtn: {
    flex: 0.47,
    height: 52,
    borderWidth: 1.5,
    borderColor: PRIMARY,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  cancelText: {
    color: PRIMARY,
    fontWeight: '700',
    fontSize: 16,
  },
});