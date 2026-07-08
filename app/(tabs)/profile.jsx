import React, { useState, useEffect } from 'react';
import { ScrollView, View, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

import { API_BASE_URL } from '../../constants/apiConfig';
import TopNavbar from '../../components/Navigation/TopNavbar';
import BottomTabBar from '../../components/Navigation/BottomTabBar';
import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfileMenu from '../../components/Profile/ProfileMenu';
import LogoutButton from '../../components/Profile/LogoutButton';

const menuItems = [
  { id: 1, label: "Change Password", icon: "lock" },
  { id: 2, label: "Preferences", icon: "settings" },
  { id: 3, label: "Privacy Settings", icon: "shield" },
  { id: 4, label: "Help Center", icon: "help-circle" },
];

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState({ name: 'Loading...', email: 'Loading...' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (!token) {
        router.replace('/');
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data && response.data.user) {
        setUserData({
          name: response.data.user.username,
          email: response.data.user.email
        });
      }
    } catch (error) {
      console.log("Error fetching profile", error);
      if (error.response?.status === 401) {
        // Token expired or invalid
        await SecureStore.deleteItemAsync('userToken');
        router.replace('/');
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleEditAvatar = () => {
    console.log("Edit avatar pressed");
  };

  const handleMenuItemPress = (item) => {
    console.log("Menu item pressed:", item.label);
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Yes", 
          onPress: async () => {
            try {
              const token = await SecureStore.getItemAsync('userToken');
              if (token) {
                // Call backend logout
                await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
                  headers: { Authorization: `Bearer ${token}` }
                });
              }
            } catch (error) {
              console.log("Error from backend logout", error);
            } finally {
              // Always clean local storage
              await SecureStore.deleteItemAsync('userToken');
              router.replace('/');
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4">
        {/* Top Navbar */}
        <TopNavbar showSearch={false} />
      </View>
      
      <ScrollView 
        contentContainerClassName="pb-24 pt-2"
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View className="items-center py-10">
            <ActivityIndicator size="large" color="#3B82F6" />
          </View>
        ) : (
          <ProfileHeader 
            name={userData.name}
            email={userData.email}
            onEditAvatar={handleEditAvatar}
          />
        )}
        
        {/* Organisme: Tools & Settings Menu */}
        <ProfileMenu 
          menuItems={menuItems}
          onMenuItemPress={handleMenuItemPress}
        />
        
        {/* Molekul: Log Out Button */}
        <LogoutButton onLogout={handleLogout} />
      </ScrollView>

      {/* Navigasi Bawah */}

    </SafeAreaView>
  );
}
