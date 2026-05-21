import React, { useEffect, type ComponentProps, type ReactNode } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
type IoniconsName = ComponentProps<typeof Ionicons>['name'];

type MenuItemProps = {
  iconName: IoniconsName;
  iconColor: string;
  title: string;
};

type MenuSectionProps = {
  children: ReactNode;
};

const MenuItem = ({ iconName, iconColor, title }: MenuItemProps) => (
  <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
    <View style={styles.menuItemLeft}>
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={22} color={iconColor} style={styles.menuIcon} />
      </View>
      <Text style={styles.menuItemText}>{title}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#A0A5B1"  />
  </TouchableOpacity>
);

const MenuSection = ({ children }: MenuSectionProps) => (
  <View style={styles.menuSection}>{children}</View>
);

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [fontReady, setFontReady] = React.useState(false);

  useEffect(() => {
    let cancelled = false;
    void Ionicons.loadFont().then(() => {
      if (!cancelled) {
        setFontReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!fontReady) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="#1A1D20" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={20} color="#1A1D20" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#1A1D20" />
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=11' }}
            style={styles.avatar}
          />
          <View style={styles.profileDetails}>
            <Text style={styles.profileName}>Vishal Khadok</Text>
            <Text style={styles.profileBio}>I love fast food</Text>
          </View>
        </View>

        <MenuSection>
          <MenuItem iconName="person-outline" iconColor="#FF7A59" title="Personal Info" />
          <MenuItem iconName="map-outline" iconColor="#5B7CFA" title="Addresses" />
        </MenuSection>

        <MenuSection>
          <MenuItem iconName="bag-outline" iconColor="#4FA0FA" title="Cart" />
          <MenuItem iconName="heart-outline" iconColor="#C95BFA" title="Favourite" />
          <MenuItem iconName="notifications-outline" iconColor="#FAA84F" title="Notifications" />
          <MenuItem iconName="card-outline" iconColor="#4FB5FA" title="Payment Method" />
        </MenuSection>

        <MenuSection>
          <MenuItem iconName="help-circle-outline" iconColor="#FA6D4F" title="FAQs" />
          <MenuItem iconName="color-filter-outline" iconColor="#4FDFFA" title="User Reviews" />
          <MenuItem iconName="settings-outline" iconColor="#7C4FFA" title="Settings" />
        </MenuSection>

        <MenuSection>
          <MenuItem iconName="log-out-outline" iconColor="#FA4F4F" title="Log Out" />
        </MenuSection>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  headerButton: {
    width: 44,
    height: 44,
    backgroundColor: '#F3F4F6',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1D20',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
    backgroundColor: '#FBCBB9',
  },
  profileDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2C3A47',
    marginBottom: 6,
  },
  profileBio: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  menuSection: {
    backgroundColor: '#F8F9FB',
    borderRadius: 20,
    padding: 10,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuIcon: {
    textAlign: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
});
