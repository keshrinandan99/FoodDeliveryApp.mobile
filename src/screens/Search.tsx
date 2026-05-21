import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  
  StatusBar,
  Platform,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
// ─── Types ───────────────────────────────────────────────────────────────────

interface Restaurant {
  id: string;
  name: string;
  rating: number;
  image: string;
}

interface PopularItem {
  id: string;
  name: string;
  restaurant: string;
  image: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const RECENT_KEYWORDS = ['Burger', 'Sandwich', 'Pizza', 'Sanwich'];

const SUGGESTED_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Pansi Restaurant',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&q=80',
  },
  {
    id: '2',
    name: 'American Spicy Burger Shop',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&q=80',
  },
  {
    id: '3',
    name: 'Cafenio Coffee Club',
    rating: 4.0,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&q=80',
  },
];

const POPULAR_FAST_FOOD: PopularItem[] = [
  {
    id: '1',
    name: 'European Pizza',
    restaurant: 'Uttora Coffe House',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80',
  },
  {
    id: '2',
    name: 'Buffalo Pizza.',
    restaurant: 'Cafenio Coffee Club',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&q=80',
  },
  {
    id: '3',
    name: 'Margherita',
    restaurant: 'Pansi Restaurant',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const StarIcon = () => (
  <Text style={styles.starIcon}>★</Text>
);

const CartBadge = ({ count }: { count: number }) => (
  <View style={styles.cartWrapper}>
   <Feather name="shopping-cart" size={18} color="white" />
    {count > 0 && (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
    )}
  </View>
);

const KeywordChip = ({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.chip} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.chipText}>{label}</Text>
  </TouchableOpacity>
);

const RestaurantRow = ({ item }: { item: Restaurant }) => (
  <TouchableOpacity style={styles.restaurantRow} activeOpacity={0.8}>
    <Image
      source={{ uri: item.image }}
      style={styles.restaurantImage}
    />
    <View style={styles.restaurantInfo}>
      <Text style={styles.restaurantName}>{item.name}</Text>
      <View style={styles.ratingRow}>
        <StarIcon />
        <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const PopularCard = ({ item }: { item: PopularItem }) => (
  <TouchableOpacity style={styles.popularCard} activeOpacity={0.85}>
    <Image
      source={{ uri: item.image }}
      style={styles.popularImage}
    />
    <Text style={styles.popularName} numberOfLines={1}>
      {item.name}
    </Text>
    <Text style={styles.popularRestaurant} numberOfLines={1}>
      {item.restaurant}
    </Text>
  </TouchableOpacity>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function FoodSearchScreen() {
  const [query, setQuery] = useState('Pizza');
  const [cartCount] = useState(2);

  const handleKeyword = (kw: string) => setQuery(kw);
  const clearQuery = () => setQuery('');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* ── Header ── */}
      <View style={styles.header}>
    
        <Text style={styles.headerTitle}>Search</Text>
        <CartBadge count={cartCount} />
      </View>

      {/* ── Search Bar ── */}
      <View style={styles.searchBar}>
        <FontAwesome name="search" size={16} color="black" />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search food or restaurant…"
          placeholderTextColor="#aaa"
          returnKeyType="search"
          clearButtonMode="never"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={clearQuery} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Recent Keywords ── */}
        <Text style={styles.sectionTitle}>Recent Keywords</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {RECENT_KEYWORDS.map((kw) => (
            <KeywordChip key={kw} label={kw} onPress={() => handleKeyword(kw)} />
          ))}
        </ScrollView>

        {/* ── Suggested Restaurants ── */}
        <Text style={styles.sectionTitle}>Suggested Restaurants</Text>
        <View style={styles.restaurantList}>
          {SUGGESTED_RESTAURANTS.map((r, i) => (
            <React.Fragment key={r.id}>
              <RestaurantRow item={r} />
              {i < SUGGESTED_RESTAURANTS.length - 1 && (
                <View style={styles.divider} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* ── Popular Fast Food ── */}
        <Text style={styles.sectionTitle}>Popular Fast Food</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.popularRow}
        >
          {POPULAR_FAST_FOOD.map((item) => (
            <PopularCard key={item.id} item={item} />
          ))}
        </ScrollView>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const ORANGE = '#FF6B35';
const STAR_COLOR = '#FFA41B';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 4,
    paddingBottom: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backArrow: {
    fontSize: 24,
    color: '#333',
    lineHeight: 28,
    marginTop: -2,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    letterSpacing: 0.2,
    marginLeft:10
  },
  cartWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    fontSize: 18,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: ORANGE,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  // Search bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 16 : 14,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#888',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '400',
    paddingVertical: 0,
  },
  clearBtn: {
    fontSize: 14,
    color: '#aaa',
    paddingLeft: 6,
  },

  // Scroll
  scroll: {
    paddingHorizontal: 20,
  },

  // Section title
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 14,
    letterSpacing: 0.1,
  },

  // Keyword chips
  chipsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 24,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },

  // Restaurants
  restaurantList: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 28,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
      },
      android: { elevation: 3 },
    }),
  },
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  restaurantImage: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  restaurantInfo: {
    flex: 1,
    marginLeft: 14,
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  starIcon: {
    color: STAR_COLOR,
    fontSize: 14,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 90,
  },

  // Popular fast food
  popularRow: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 4,
  },
  popularCard: {
    width: 145,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: { elevation: 3 },
    }),
  },
  popularImage: {
    width: 145,
    height: 130,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
  },
  popularName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 8,
    marginHorizontal: 10,
  },
  popularRestaurant: {
    fontSize: 11,
    color: '#888',
    fontWeight: '500',
    marginTop: 2,
    marginHorizontal: 10,
    marginBottom: 10,
  },
});