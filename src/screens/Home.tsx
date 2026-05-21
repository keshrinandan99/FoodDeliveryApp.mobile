import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';
import Entypo from '@expo/vector-icons/Entypo';
import { SafeAreaView } from "react-native-safe-area-context";
const ORANGE = "#FF7F50";
const DARK = "#1A1A2E";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';
import { useNavigation } from "@react-navigation/native";
const CATEGORIES = [
  { id: "1", label: "All", emoji: "🔥" },
  { id: "2", label: "Hot Dog", emoji: "🌭" },
  { id: "3", label: "Burger", emoji: "🍔" },
  { id: "4", label: "Pizza", emoji: "🍕" },
  { id: "5", label: "Tacos", emoji: "🌮" },
  { id: "6", label: "Noodles", emoji: "🍜" },
];

const RESTAURANTS = [
  {
    id: "1",
    name: "Rose Garden Restaurant",
    tags: "Burger · Chicken · Riché · Wings",
    rating: "4.7",
    delivery: "Free",
    deliveryColor: "#4CAF50",
    time: "20 min",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: "2",
    name: "The Grain Bowl Co.",
    tags: "Salads · Bowls · Vegan · Healthy",
    rating: "4.5",
    delivery: "$1.99",
    deliveryColor: ORANGE,
    time: "30 min",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    id: "3",
    name: "Spice Junction",
    tags: "Indian · Curry · Biryani · Wraps",
    rating: "4.8",
    delivery: "Free",
    deliveryColor: "#4CAF50",
    time: "25 min",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
  },
   {
    id: "4",
    name: "Rose Garden Restaurant",
    tags: "Burger · Chicken · Riché · Wings",
    rating: "4.7",
    delivery: "Free",
    deliveryColor: "#4CAF50",
    time: "20 min",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: "5",
    name: "The Grain Bowl Co.",
    tags: "Salads · Bowls · Vegan · Healthy",
    rating: "4.5",
    delivery: "$1.99",
    deliveryColor: ORANGE,
    time: "30 min",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    id: "6",
    name: "Spice Junction",
    tags: "Indian · Curry · Biryani · Wraps",
    rating: "4.8",
    delivery: "Free",
    deliveryColor: "#4CAF50",
    time: "25 min",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
  },
];
const navigation =
  useNavigation<NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>>();

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("1");
  const [search, setSearch] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.menuBtn}>
            <Entypo name="menu" size={28} color="black" />
          </TouchableOpacity>

          <View style={styles.locationBox}>
            <Text style={styles.deliverTo}>DELIVER TO</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationName}>Halal Lab office</Text>
              <Text style={styles.chevron}>▾</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.cartBtn}>
           <Feather name="shopping-cart" size={18} color="white" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Greeting */}
        <View style={styles.section}>
          <Text style={styles.greeting}>
            Hey Nandan, <Text style={styles.greetingBold}>Good Afternoon!</Text>{" "}
            👋
          </Text>

          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}><FontAwesome name="search" size={16} color="black" /></Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search dishes, restaurants"
              placeholderTextColor="#BBBBBB"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* Categories */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All ›</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.pillScroll}
            contentContainerStyle={{ paddingRight: 20 }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.pill, isActive && styles.pillActive]}
                  onPress={() => setActiveCategory(cat.id)}
                >
                  <Text style={styles.pillEmoji}>{cat.emoji}</Text>
                  <Text
                    style={[styles.pillText, isActive && styles.pillTextActive]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Restaurants */}
          <View style={[styles.sectionHeader, { marginTop: 8 }]}>
            <Text style={styles.sectionTitle}>Open Restaurants</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All ›</Text>
            </TouchableOpacity>
          </View>

          {RESTAURANTS.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.card}
              activeOpacity={0.85}
              onPress={()=>navigation.navigate('ResturantDetails',{resturantId:r.id})}
            >
              <Image
                source={{ uri: r.image }}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.cardBody}>
                <Text style={styles.cardName}>{r.name}</Text>
                <Text style={styles.cardTags}>{r.tags}</Text>
                <View style={styles.badgeRow}>
                  <View style={styles.badge}>
                    <Text style={styles.star}>★</Text>
                    <Text style={styles.badgeText}>{r.rating}</Text>
                  </View>
                  <View style={styles.badge}>
                   <Image source={require("../../assets/images/delivery.png") } style={{width:18,height:18}}/>
                    <Text
                      style={[styles.badgeText, { color: r.deliveryColor }]}
                    >
                      {r.delivery}
                    </Text>
                  </View>
                  <View style={styles.badge}>
                    <Image source={require("../../assets/images/clock.png")} style={{height:18,width:18}}/>
                    <Text style={styles.badgeText}>{r.time}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scroll: {
    flex: 1,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  menuBtn: {
    gap: 5,
  },
  menuLine: {
    height: 2.5,
    backgroundColor: DARK,
    borderRadius: 2,
    marginBottom: 5,
  },
  locationBox: {
    alignItems: "center",
  },
  deliverTo: {
    fontSize: 11,
    fontWeight: "700",
    color: ORANGE,
    letterSpacing: 0.5,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationName: {
    fontSize: 13,
    fontWeight: "700",
    color: DARK,
  },
  chevron: {
    fontSize: 13,
    color: ORANGE,
  },
  cartBtn: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: DARK,
    alignItems: "center",
    justifyContent: "center",
  },
  cartIcon: {
    fontSize: 18,
  },
  cartBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: ORANGE,
    width: 18,
    height: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  greeting: {
    fontFamily: "Poppins-Medium",
    fontSize: 18,
    color: DARK,
    lineHeight: 28,
    marginBottom: 16,
  },
  greetingBold: {
    fontFamily: "Poppins-Bold",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 22,
    gap: 10,
  },
  searchIcon: {
   width:18,
   height:18
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: DARK,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: "700",
    color: ORANGE,
  },
  pillScroll: {
    marginBottom: 20,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#EEEEEE",
    backgroundColor: "#FFFFFF",
    marginRight: 10,
  },
  pillActive: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  pillEmoji: {
    fontSize: 14,
  },
  pillText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333333",
  },
  pillTextActive: {
    color: "#FFFFFF",
  },
  card: {
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 170,
    backgroundColor: "#E8E8E8",
  },
  cardBody: {
    padding: 12,
  },
  cardName: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    fontWeight: "800",
    color: DARK,
    marginBottom: 3,
  },
  cardTags: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#999999",
    fontWeight: "600",
    marginBottom: 10,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  star: {
    color: ORANGE,
    fontSize: 13,
  },
  badgeText: {
    fontSize: 13,
    color: "#444444",
    fontWeight: "600",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    backgroundColor: "#FFFFFF",
  },
  navItem: {
    alignItems: "center",
    gap: 3,
  },
  navIcon: {
    fontSize: 22,
  },
  navLabel: {
    fontSize: 10,
    color: "#CCCCCC",
    fontWeight: "600",
  },
  navLabelActive: {
    color: ORANGE,
  },
});
