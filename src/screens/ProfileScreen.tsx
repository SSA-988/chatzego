// src/screens/ProfileScreen.tsx
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const { user, logout } = useAuthStore();
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => {
            logout();
            // Navigation will auto-switch because AppNavigation watches isAuthenticated
            // But to be safe, we can reset stack
          
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="px-6 pt-8 pb-6">
          <Text className="text-3xl font-extrabold text-white">Profile</Text>
        </View>

        {/* USER CARD */}
        <View className="mx-6 rounded-3xl bg-zinc-900 px-5 py-6 flex-row items-center">
          <View className="w-20 h-20 rounded-full bg-cyan-500 items-center justify-center mr-5">
            <Text className="text-3xl font-bold text-black">
              {user?.username[0].toUpperCase() || 'U'}
            </Text>
          </View>

          <View className="flex-1">
            <Text className="text-2xl font-bold text-white">
              {user?.username || 'User'}
            </Text>
            <Text className="mt-1 text-gray-400">{user?.email || ''}</Text>
          </View>
        </View>

        {/* MENU SECTION (placeholders for future) */}
        <View className="mt-8 mx-6 space-y-3">
          <ProfileItem icon="person-outline" title="Edit Profile" />
          <ProfileItem icon="shield-outline" title="Privacy" />
          <ProfileItem icon="settings-outline" title="Settings" />
          <ProfileItem icon="help-circle-outline" title="Help & Support" />
        </View>

        {/* LOGOUT */}
        <View className="mt-12 mx-6">
          <Pressable
            onPress={handleLogout}
            className="w-full py-4 rounded-2xl bg-red-600/20 items-center border border-red-600/30"
          >
            <Text className="text-lg font-semibold text-red-500">Log out</Text>
          </Pressable>
        </View>

        {/* APP INFO */}
        <View className="mt-12 mb-8 items-center">
          <Text className="text-sm text-gray-500">ChatZego v1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const ProfileItem = ({ icon, title }: { icon: string; title: string }) => (
  <Pressable className="flex-row items-center justify-between rounded-2xl bg-zinc-900 px-5 py-5">
    <View className="flex-row items-center">
      <Ionicons name={icon as any} size={22} color="#7ceaf2" />
      <Text className="ml-4 text-base text-white">{title}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#6b7280" />
  </Pressable>
);